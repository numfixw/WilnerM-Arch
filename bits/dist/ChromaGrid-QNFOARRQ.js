"use client";import{a as R,b as X}from"./chunk-JTWBZBNQ.js";import{c as M}from"./chunk-3RNHDNP5.js";var c=M(X(),1);var P=document.createElement("style");P.textContent=`.chroma-grid {
  --chroma-x: -9999px;
  --chroma-y: -9999px;
  --chroma-power: 0;
  position: relative;
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

.chroma-grid.has-frame {
  padding: 10px;
  border-radius: calc(var(--chroma-radius) + 10px);
  background: var(--chroma-frame);
  box-shadow: var(--chroma-frame-shadow);
  -webkit-backdrop-filter: blur(20px) saturate(1.6);
  backdrop-filter: blur(20px) saturate(1.6);
}

.chroma-frame-rim {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow:
    inset 0 0 0 1px var(--chroma-frame-edge),
    inset 0 1px 0 var(--chroma-frame-highlight);
  pointer-events: none;
}

.chroma-grid-inner {
  display: grid;
  gap: var(--chroma-gap);
  grid-template-columns: repeat(
    auto-fill,
    minmax(
      min(
        100%,
        max(var(--chroma-min), calc((100% - (var(--chroma-cols) - 1) * var(--chroma-gap)) / var(--chroma-cols)))
      ),
      1fr
    )
  );
}

.chroma-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 8px;
  box-sizing: border-box;
  border-radius: var(--chroma-radius);
  background: var(--chroma-tile);
  box-shadow: var(--chroma-tile-shadow);
  color: var(--chroma-ink);
  text-decoration: none;
  overflow: hidden;
  isolation: isolate;
  transition: filter 0.25s ease;
}

.chroma-card:hover {
  filter: var(--chroma-hover);
}

a.chroma-card:active {
  filter: var(--chroma-press);
}

a.chroma-card:focus-visible {
  outline: 2px solid var(--chroma-ink);
  outline-offset: 2px;
}

.chroma-wash,
.chroma-color,
.chroma-card-glow {
  -webkit-mask-image: radial-gradient(
    circle var(--chroma-r) at calc(var(--chroma-x) - var(--chroma-ox, 0px))
      calc(var(--chroma-y) - var(--chroma-oy, 0px)),
    var(--chroma-stops)
  );
  mask-image: radial-gradient(
    circle var(--chroma-r) at calc(var(--chroma-x) - var(--chroma-ox, 0px))
      calc(var(--chroma-y) - var(--chroma-oy, 0px)),
    var(--chroma-stops)
  );
}

.chroma-wash {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(130% 70% at 50% 100%, var(--chroma-accent), transparent 72%);
  opacity: calc(var(--chroma-glow) * var(--chroma-power) * 0.45);
}

.chroma-media {
  position: relative;
  z-index: 1;
  aspect-ratio: var(--chroma-ratio);
  border-radius: max(0px, calc(var(--chroma-radius) - 8px));
  overflow: hidden;
  background: var(--chroma-well);
}

.chroma-media img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  -webkit-user-drag: none;
}

.chroma-mono {
  filter: grayscale(var(--chroma-gray)) brightness(calc(1 - var(--chroma-dim)));
}

.chroma-color {
  opacity: var(--chroma-power);
}

.chroma-media-rim {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--chroma-media-edge);
  pointer-events: none;
}

.chroma-info {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 2px 6px 4px;
}

.chroma-title {
  overflow: hidden;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chroma-subtitle {
  overflow: hidden;
  font-size: 13px;
  line-height: 1.35;
  color: var(--chroma-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chroma-card-rim,
.chroma-card-glow {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  pointer-events: none;
}

.chroma-card-rim {
  box-shadow:
    inset 0 0 0 1px var(--chroma-tile-edge),
    inset 0 1px 0 var(--chroma-tile-highlight);
}

.chroma-card-glow {
  box-shadow:
    inset 0 0 0 1px var(--chroma-accent),
    inset 0 0 16px -8px var(--chroma-accent);
  opacity: calc(var(--chroma-border) * var(--chroma-power));
}

.chroma-grid[data-reveal='card'] .chroma-wash,
.chroma-grid[data-reveal='card'] .chroma-color,
.chroma-grid[data-reveal='card'] .chroma-card-glow {
  -webkit-mask-image: none;
  mask-image: none;
  opacity: 0;
  transition: opacity var(--chroma-fade) ease;
}

.chroma-grid[data-reveal='card'] .chroma-card:hover .chroma-wash {
  opacity: calc(var(--chroma-glow) * 0.45);
  transition-duration: 0.3s;
}

.chroma-grid[data-reveal='card'] .chroma-card:hover .chroma-color {
  opacity: 1;
  transition-duration: 0.3s;
}

.chroma-grid[data-reveal='card'] .chroma-card:hover .chroma-card-glow {
  opacity: var(--chroma-border);
  transition-duration: 0.3s;
}
`;document.head.append(P);var e=M(R(),1),A={dark:{"--chroma-frame":"rgba(38, 35, 46, 0.66)","--chroma-frame-edge":"rgba(255, 255, 255, 0.08)","--chroma-frame-highlight":"rgba(255, 255, 255, 0.07)","--chroma-frame-shadow":"0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)","--chroma-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--chroma-tile-edge":"rgba(255, 255, 255, 0.07)","--chroma-tile-highlight":"rgba(255, 255, 255, 0.12)","--chroma-tile-shadow":"0 4px 10px -4px rgba(0, 0, 0, 0.7)","--chroma-media-edge":"rgba(255, 255, 255, 0.06)","--chroma-well":"rgba(255, 255, 255, 0.08)","--chroma-ink":"#f4f4f5","--chroma-muted":"rgba(244, 244, 245, 0.55)","--chroma-hover":"brightness(1.12)","--chroma-press":"brightness(0.85)"},light:{"--chroma-frame":"rgba(240, 240, 243, 0.8)","--chroma-frame-edge":"rgba(24, 24, 27, 0.07)","--chroma-frame-highlight":"rgba(255, 255, 255, 0.95)","--chroma-frame-shadow":"0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)","--chroma-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--chroma-tile-edge":"rgba(24, 24, 27, 0.08)","--chroma-tile-highlight":"rgba(255, 255, 255, 1)","--chroma-tile-shadow":"0 4px 10px -5px rgba(24, 24, 27, 0.25)","--chroma-media-edge":"rgba(24, 24, 27, 0.06)","--chroma-well":"rgba(24, 24, 27, 0.05)","--chroma-ink":"#27272a","--chroma-muted":"rgba(39, 39, 42, 0.55)","--chroma-hover":"brightness(0.97)","--chroma-press":"brightness(0.92)"}},Y=[{image:"https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=800&q=80&auto=format&fit=crop",title:"Golden Hour",subtitle:"Sky study",accent:"#ff8a4c"},{image:"https://images.unsplash.com/photo-1520930528075-4ea5ead759f5?w=800&q=80&auto=format&fit=crop",title:"Steel Arches",subtitle:"Sculpture",accent:"#ff5a36"},{image:"https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=800&q=80&auto=format&fit=crop",title:"Black Beach",subtitle:"Landscape",accent:"#a98bff"},{image:"https://images.unsplash.com/photo-1524400968894-6e997a66e03f?w=800&q=80&auto=format&fit=crop",title:"Cloud Front",subtitle:"Weather",accent:"#ffb27a"},{image:"https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=800&q=80&auto=format&fit=crop",title:"Pink Drift",subtitle:"Sky study",accent:"#ff7eb6"},{image:"https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=800&q=80&auto=format&fit=crop",title:"Cumulus",subtitle:"Weather",accent:"#7cc4ff"}],h=(m,l,d)=>Math.min(d,Math.max(l,m)),J=m=>{let l=h(1-m,0,.95),d=[];for(let g=0;g<=12;g++){let u=g/12,i=h((u-l)/Math.max(1e-4,1-l),0,1),w=1-i*i*i*(i*(i*6-15)+10);d.push(`rgba(0, 0, 0, ${w.toFixed(3)}) ${(u*100).toFixed(1)}%`)}return d.join(", ")},K=({items:m,columns:l=3,minCardWidth:d=180,gap:g=12,radius:u=260,softness:i=.6,damping:w=.45,fadeOut:E=.6,grayscale:B=1,dim:T=.12,glow:W=.5,borderGlow:j=1,reveal:$="spotlight",aspectRatio:D="3 / 2",cardRadius:G=22,showInfo:H=!0,frame:N=!1,theme:O="dark",className:z=""})=>{let L=(0,c.useRef)(null),y=(0,c.useRef)(null),k=(0,c.useRef)(null),_=m?.length?m:Y;y.current={damping:w,fadeOut:E,spotlight:$!=="card"},(0,c.useEffect)(()=>{let r=L.current;if(!r)return;let x=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,a={x:0,y:0,tx:0,ty:0,power:0,target:0,primed:!1},n=0,s=0,p=()=>{let t=r.getBoundingClientRect();r.querySelectorAll("[data-chroma-area]").forEach(o=>{let f=o.getBoundingClientRect();o.style.setProperty("--chroma-ox",`${f.left-t.left}px`),o.style.setProperty("--chroma-oy",`${f.top-t.top}px`)})};k.current=p;let F=t=>{n=0;let o=y.current;if(!o)return;let f=s?Math.min(.05,(t-s)/1e3):1/60;s=t;let C=x?1:1-Math.exp(-f/Math.max(.01,o.damping*.32));a.x+=(a.tx-a.x)*C,a.y+=(a.ty-a.y)*C;let U=a.target>a.power?.1:Math.max(.02,o.fadeOut*.35);a.power+=(a.target-a.power)*(x?1:1-Math.exp(-f/U)),r.style.setProperty("--chroma-x",`${a.x.toFixed(2)}px`),r.style.setProperty("--chroma-y",`${a.y.toFixed(2)}px`),r.style.setProperty("--chroma-power",a.power.toFixed(4)),Math.abs(a.tx-a.x)<.1&&Math.abs(a.ty-a.y)<.1&&Math.abs(a.target-a.power)<.002?(a.power=a.target,r.style.setProperty("--chroma-power",a.power.toFixed(4)),s=0):n=requestAnimationFrame(F)},S=()=>{n||(n=requestAnimationFrame(F))},v=t=>{if(!y.current?.spotlight)return;let o=r.getBoundingClientRect();a.tx=t.clientX-o.left,a.ty=t.clientY-o.top,(!a.primed||a.power<.02)&&(a.x=a.tx,a.y=a.ty,a.primed=!0),a.target=1,S()},b=()=>{a.target=0,S()},q=new ResizeObserver(p);return q.observe(r),r.addEventListener("pointermove",v),r.addEventListener("pointerdown",v),r.addEventListener("pointerleave",b),r.addEventListener("pointercancel",b),p(),()=>{cancelAnimationFrame(n),q.disconnect(),r.removeEventListener("pointermove",v),r.removeEventListener("pointerdown",v),r.removeEventListener("pointerleave",b),r.removeEventListener("pointercancel",b),k.current=null}},[]),(0,c.useLayoutEffect)(()=>{k.current?.()});let I={...A[O]??A.dark,"--chroma-cols":Math.max(1,Math.round(l)),"--chroma-min":`${Math.max(80,d)}px`,"--chroma-gap":`${Math.max(0,g)}px`,"--chroma-r":`${Math.max(20,u)}px`,"--chroma-stops":J(h(i,0,1)),"--chroma-gray":h(B,0,1),"--chroma-dim":h(T,0,.9),"--chroma-glow":h(W,0,1),"--chroma-border":h(j,0,1),"--chroma-fade":`${Math.max(0,E)}s`,"--chroma-ratio":D,"--chroma-radius":`${Math.max(0,G)}px`};return(0,e.jsxs)("div",{ref:L,className:`chroma-grid${N?" has-frame":""}${z?` ${z}`:""}`,"data-reveal":$==="card"?"card":"spotlight",style:I,children:[(0,e.jsx)("div",{className:"chroma-grid-inner",children:_.map((r,x)=>{let a=r.accent??r.borderColor??"#ffffff",n=`${r.title}-${x}`,s={"--chroma-accent":a},p=(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:"chroma-wash","aria-hidden":"true"}),(0,e.jsxs)("div",{className:"chroma-media","data-chroma-area":"",children:[(0,e.jsx)("img",{className:"chroma-mono",src:r.image,alt:r.alt??r.title??"",loading:"lazy"}),(0,e.jsx)("img",{className:"chroma-color",src:r.image,alt:"","aria-hidden":"true",loading:"lazy"}),(0,e.jsx)("span",{className:"chroma-media-rim","aria-hidden":"true"})]}),H&&(r.title||r.subtitle)&&(0,e.jsxs)("div",{className:"chroma-info",children:[r.title&&(0,e.jsx)("span",{className:"chroma-title",children:r.title}),r.subtitle&&(0,e.jsx)("span",{className:"chroma-subtitle",children:r.subtitle})]}),(0,e.jsx)("span",{className:"chroma-card-rim","aria-hidden":"true"}),(0,e.jsx)("span",{className:"chroma-card-glow","aria-hidden":"true"})]});return r.url?(0,e.jsx)("a",{className:"chroma-card","data-chroma-area":"",style:s,href:r.url,target:r.url.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:p},n):(0,e.jsx)("article",{className:"chroma-card","data-chroma-area":"",style:s,children:p},n)})}),N&&(0,e.jsx)("span",{className:"chroma-frame-rim","aria-hidden":"true"})]})},Z=K;export{K as ChromaGrid,Z as default};
