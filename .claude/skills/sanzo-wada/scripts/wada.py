#!/usr/bin/env python3
"""Look up, search and export Sanzo Wada color combinations. Standard library only.

  wada.py show 42 [--vol 2]            colors, roles, lightness, contrast
  wada.py color "raw sienna"           a color and every combination that uses it
  wada.py near D6C5A8                  closest Wada colors to a hex
  wada.py match D6C5A8 [8A9A8B ...]    combinations that contain something close to ALL given colors
  wada.py find --size 3 --want blue,orange --avoid violet --feel soft --min-span 0.3
  wada.py month april                  the six Volume 2 combinations for a month
  wada.py random --size 4
  wada.py sheet 42 118 201 --out s.svg swatch sheet to look at (big, medium, small shares)
  wada.py export 42 --format css       css | json | csv | ase (Adobe swatch file, needs --out)
"""
import argparse, json, math, os, random, re, struct, sys
from difflib import get_close_matches
from html import escape

D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'wada.json'), encoding='utf-8'))
COL = D['colors']
VOL = {v: {int(k): n for k, n in D[f'vol{v}'].items()} for v in (1, 2)}
MONTHS = 'january february march april may june july august september october november december'.split()
FAMILIES = 'pink red orange yellow green teal blue violet brown dark-neutral light-neutral'.split()

def rgb(h):
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(c * 2 for c in h)
    if not re.fullmatch('[0-9a-fA-F]{6}', h): sys.exit(f'not a hex color: {h}')
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]
def lin(v): v /= 255; return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
def lab(h):  # OKLab
    r, g, b = map(lin, rgb(h))
    l = (.4122214708*r + .5363325363*g + .0514459929*b) ** (1/3)
    m = (.2119034982*r + .6806995451*g + .1073969566*b) ** (1/3)
    s = (.0883024619*r + .2817188376*g + .6299787005*b) ** (1/3)
    return (.2104542553*l + .793617785*m - .0040720468*s, 1.9779984951*l - 2.428592205*m + .4505937099*s,
            .0259040371*l + .7827717662*m - .808675766*s)
def lch(h): L, a, b = lab(h); return L, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360
def dist(a, b): return 100 * math.dist(lab(a), lab(b))
def contrast(a, b):
    x, y = sorted(sum(k * lin(v) for k, v in zip((.2126, .7152, .0722), rgb(h))) for h in (a, b))
    return (y + .05) / (x + .05)
def family(h):
    L, C, H = lch(h)
    if C < .04: return 'dark-neutral' if L < .4 else 'light-neutral'
    if L < .48 and 20 <= H < 110: return 'brown'
    for top, n in ((15, 'pink'), (45, 'red'), (75, 'orange'), (110, 'yellow'), (170, 'green'), (215, 'teal'), (280, 'blue'), (330, 'violet')):
        if H < top: return n
    return 'pink'
def hx(n): return COL[n]['hex']
def combo(k, vol):
    if k not in VOL[vol]: sys.exit(f'Volume {vol} has combinations 1 to {max(VOL[vol])}, not {k}')
    return VOL[vol][k]
def span(ns): Ls = [lch(hx(n))[0] for n in ns]; return max(Ls) - min(Ls)
def roles(ns):
    """Our suggestion, not Wada's: strongest color small, lightest of the rest large, others in between."""
    acc = max(ns, key=lambda n: lch(hx(n))[1])
    rest = sorted((n for n in ns if n != acc), key=lambda n: -lch(hx(n))[0])
    out = [(rest[0], 'large')] + [(n, 'medium') for n in rest[1:]] + [(acc, 'accent')]
    return out
SHARE = {2: (75, 25), 3: (60, 30, 10), 4: (55, 22, 15, 8)}
def shares(n): return SHARE.get(n) or tuple([50] + [40 / (n - 2)] * (n - 2) + [10])
def feels(ns):
    v = [lch(hx(n)) for n in ns]; C = [x[1] for x in v]; L = [x[0] for x in v]; f = set()
    if max(C) < .12: f.add('soft')
    if sum(c >= .12 for c in C) >= 2: f.add('bold')
    if sum(L) / len(L) >= .72: f.add('light')
    if sum(L) / len(L) < .55: f.add('dark')
    return f
def line(k, vol, extra=''):
    ns = combo(k, vol)
    print(f"V{vol} #{k:<4}" + ' | '.join(f'{n} {hx(n)}' for n in ns) + f'   (light-dark span {span(ns):.2f}){extra}')
def show(k, vol):
    ns = combo(k, vol); print(f'Volume {vol}, combination {k}: {len(ns)} colors, light-dark span {span(ns):.2f}, feel: {", ".join(sorted(feels(ns))) or "medium"}')
    for (n, r), s in zip(roles(ns), shares(len(ns))):
        L, C, H = lch(hx(n)); est = '  [hex estimated]' if COL[n].get('estimated') else ''
        print(f"  {n:26} {hx(n)}  CMYK {'/'.join(map(str, COL[n]['cmyk'])):13} L{L*100:3.0f} C{C:.2f} {family(hx(n)):13} suggested: {r} ~{s:.0f}%{est}")
    for i, a in enumerate(ns):
        for b in ns[:i]:
            c = contrast(hx(a), hx(b)); note = 'text ok' if c >= 4.5 else 'large text only' if c >= 3 else 'not for text'
            print(f'  {b} / {a}: contrast {c:.1f} ({note})')
def lookup(q):
    norm = lambda s: re.sub('[^a-z0-9]', '', s.lower())
    names = {norm(n): n for n in COL}; k = norm(q)
    if k in names: return [names[k]]
    hit = [n for s, n in names.items() if k and k in s]
    return hit or [names[x] for x in get_close_matches(k, names, 3, .6)]
def svg(ks, vol):
    W, H, G = 640, 200, 60; o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W+40} {len(ks)*(H+G)+20}" font-family="Helvetica,Arial,sans-serif"><rect width="100%" height="100%" fill="#FFFFFF"/>']
    for i, k in enumerate(ks):
        y, x = 20 + i * (H + G), 20.0; R = roles(combo(k, vol)); lx = 20
        o.append(f'<text x="20" y="{y+12}" font-size="14" font-weight="bold" fill="#222">Volume {vol}, no. {k}</text>')
        for (n, _), s in zip(R, shares(len(R))):
            w = W * s / 100; o.append(f'<rect x="{x:.1f}" y="{y+20}" width="{w:.1f}" height="{H-20}" fill="{hx(n)}"/>'); x += w
        o.append(f'<rect x="20" y="{y+20}" width="{W}" height="{H-20}" fill="none" stroke="#CCC"/>')
        for j, (n, _) in enumerate(R):
            cx = 20 + (j % 4) * W / 4; cy = y + H + 14 + (j // 4) * 14
            o.append(f'<text x="{cx:.0f}" y="{cy}" font-size="9" fill="#333">{escape(n)} {hx(n)}</text>')
    return '\n'.join(o + ['</svg>'])
def ase(ns, title):
    s16 = lambda s: struct.pack('>H', len(s) + 1) + s.encode('utf-16-be') + b'\0\0'
    blk = lambda t, b: struct.pack('>HI', t, len(b)) + b
    cs = [blk(1, s16(n) + b'RGB ' + struct.pack('>3f', *(v / 255 for v in rgb(hx(n)))) + struct.pack('>H', 2)) for n in ns]
    return b'ASEF' + struct.pack('>HHI', 1, 0, len(cs) + 2) + blk(0xC001, s16(title)) + b''.join(cs) + blk(0xC002, b'')
def export(k, vol, fmt):
    ns = combo(k, vol); slug = lambda n: re.sub('[^a-z0-9]+', '-', n.lower()).strip('-')
    if fmt == 'css': return f'/* Sanzo Wada, Volume {vol}, no. {k} */\n:root {{\n' + ''.join(f'  --{slug(n)}: {hx(n)};\n' for n in ns) + '}\n'
    if fmt == 'json': return json.dumps({'volume': vol, 'combination': k, 'colors': [{'name': n, **COL[n]} for n in ns]}, indent=2, ensure_ascii=False) + '\n'
    if fmt == 'csv': return 'name,hex,r,g,b,c,m,y,k\n' + ''.join(','.join([n, hx(n), *map(str, rgb(hx(n))), *map(str, COL[n]['cmyk'])]) + '\n' for n in ns)
    return ase(ns, f'Wada V{vol} {k}')
def fams(s):
    out = [x.strip() for x in s.split(',') if x.strip()]
    bad = [x for x in out if x not in FAMILIES]
    if bad: sys.exit(f'unknown color family {bad}; choose from {", ".join(FAMILIES)}')
    return out
def write(out, data):
    if out:
        with open(out, 'wb') as f: f.write(data if isinstance(data, bytes) else data.encode())
        print('wrote', out)
    elif isinstance(data, bytes): sys.exit('ase is a binary file: add --out name.ase')
    else: print(data, end='')

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sub = p.add_subparsers(dest='cmd', required=True)
    def add(n, vol=True):
        q = sub.add_parser(n)
        if vol: q.add_argument('--vol', type=int, choices=(1, 2), default=1)
        return q
    add('show').add_argument('n', type=int, nargs='+')
    add('color', False).add_argument('name')
    q = add('near', False); q.add_argument('hex'); q.add_argument('--limit', type=int, default=6)
    q = add('match'); q.add_argument('hex', nargs='+'); q.add_argument('--size', type=int); q.add_argument('--limit', type=int, default=10)
    q = add('find'); q.add_argument('--size', type=int); q.add_argument('--want', type=fams, default=[]); q.add_argument('--avoid', type=fams, default=[])
    q.add_argument('--feel', choices=('soft', 'bold', 'light', 'dark')); q.add_argument('--min-span', type=float, default=0); q.add_argument('--limit', type=int, default=15)
    add('month', False).add_argument('name')
    add('random').add_argument('--size', type=int)
    q = add('sheet'); q.add_argument('n', type=int, nargs='+'); q.add_argument('--out')
    q = add('export'); q.add_argument('n', type=int); q.add_argument('--format', choices=('css', 'json', 'csv', 'ase'), default='css'); q.add_argument('--out')
    a = p.parse_args()
    if a.cmd == 'show': [show(k, a.vol) for k in a.n]
    elif a.cmd == 'color':
        r = lookup(a.name)
        if not r: sys.exit('no such color; try: near HEX')
        for n in r[:8]:
            print(f"{n} {hx(n)} CMYK {COL[n]['cmyk']}" + (' [hex estimated]' if COL[n].get('estimated') else ''))
            for v in (1, 2): print(f'  Volume {v}:', ', '.join(str(k) for k, ns in VOL[v].items() if n in ns) or 'none')
    elif a.cmd == 'near':
        for n in sorted(COL, key=lambda n: dist(a.hex, hx(n)))[:a.limit]: print(f'{dist(a.hex, hx(n)):5.1f}  {n} {hx(n)}')
    elif a.cmd == 'match':
        res = []
        from itertools import permutations
        for k, ns in VOL[a.vol].items():
            if len(ns) < len(a.hex) or (a.size and len(ns) != a.size): continue
            # each fixed color must use up a different Wada color
            res.append(min((max(d := [dist(h, hx(n)) for h, n in zip(a.hex, pm)]), sum(d), k, pm) for pm in permutations(ns, len(a.hex))))
        if not res: sys.exit('no combination has that many colors')
        for w, _, k, pm in sorted(res)[:a.limit]: line(k, a.vol, f'  worst match {w:.1f} via {", ".join(pm)}')
    elif a.cmd == 'find':
        hits = []
        for k, ns in VOL[a.vol].items():
            fs = {family(hx(n)) for n in ns}
            if a.size and len(ns) != a.size or not set(a.want) <= fs or set(a.avoid) & fs: continue
            if a.feel and a.feel not in feels(ns) or span(ns) < a.min_span: continue
            hits.append(k)
        print(f'{len(hits)} found' + (f', showing the {a.limit} with most light-dark span' if len(hits) > a.limit else ''))
        for k in sorted(hits, key=lambda k: -span(combo(k, a.vol)))[:a.limit]: line(k, a.vol)
    elif a.cmd == 'month':
        i = [j for j, m in enumerate(MONTHS) if m.startswith(a.name.lower()[:3])]
        if not i: sys.exit('give a month name')
        for k in range(i[0] * 6 + 1, i[0] * 6 + 7): line(k, 2)
    elif a.cmd == 'random':
        ks = [k for k, ns in VOL[a.vol].items() if not a.size or len(ns) == a.size]
        if not ks: sys.exit('no combinations of that size')
        show(random.choice(ks), a.vol)
    elif a.cmd == 'sheet': write(a.out, svg(a.n, a.vol))
    elif a.cmd == 'export': write(a.out, export(a.n, a.vol, a.format))
if __name__ == '__main__': main()
