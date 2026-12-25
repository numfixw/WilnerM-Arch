"""rhino: control an open Rhino 7 from the terminal."""
import argparse
import json
import shutil
import socket
import sys
from pathlib import Path

HOME = Path.home() / ".rhino-cli"
INFO = HOME / "connection.json"
LISTENER = HOME / "listener.py"

LAYERS = """
import scriptcontext as sc
result = [{"name": l.FullPath, "visible": l.IsVisible, "locked": l.IsLocked,
           "objects": len(sc.doc.Objects.FindByLayer(l) or [])}
          for l in sc.doc.Layers if not l.IsDeleted]
"""

OBJECTS = """
import scriptcontext as sc, sys
want = sys.argv[1]
result = []
for o in sc.doc.Objects:
    layer = sc.doc.Layers[o.Attributes.LayerIndex].FullPath
    if not want or layer.lower() == want.lower():
        result.append({"id": str(o.Id), "type": str(o.ObjectType),
                       "layer": layer, "name": o.Attributes.Name or ""})
"""

SHOT = """
import clr, sys
clr.AddReference("System.Drawing")
import System.Drawing as sd
import scriptcontext as sc
path, width, height, name = sys.argv[1:]
views = sc.doc.Views
view = views.Find(name, False) if name else views.ActiveView
if view is None:
    sys.exit("no view named '%s'" % name if name else "no active view")
bitmap = view.CaptureToBitmap(sd.Size(int(width), int(height)))
if bitmap is None:
    sys.exit("Rhino could not capture the view")
bitmap.Save(path, sd.Imaging.ImageFormat.Png)
bitmap.Dispose()
"""

EXPORT = """
import scriptcontext as sc, sys
if not sc.doc.Export(sys.argv[1]):
    sys.exit("Rhino could not export to that file type or folder")
"""


class CliError(Exception):
    pass


def send(op, timeout=60, **fields):
    try:
        info = json.loads(INFO.read_text())
        request = dict(fields, op=op, token=info["token"], timeout=timeout)
        # Rhino gives up first, so its explanation reaches us.
        with socket.create_connection(("127.0.0.1", info["port"]), 5) as s:
            s.settimeout(timeout + 10)
            s.sendall(json.dumps(request).encode("ascii") + b"\n")
            data = b""
            while not data.endswith(b"\n"):
                chunk = s.recv(65536)
                if not chunk:
                    raise CliError("Rhino closed the connection.")
                data += chunk
    except socket.timeout:
        raise CliError("Rhino did not answer in time.")
    except (OSError, ValueError, KeyError):
        raise CliError("Can't reach Rhino. Open Rhino 7 and start the "
                       "listener ('rhino setup' shows how).")
    return json.loads(data)


def check(reply):
    if not reply.get("ok"):
        if reply.get("output"):
            print(reply["output"].rstrip())
        raise CliError(reply.get("error") or "Rhino reported a problem.")
    return reply


def python(code, args=(), filename="<cli>", timeout=60):
    return check(send("python", timeout, code=code, filename=filename,
                      args=list(args)))


def new_file(text, suffix=None):
    path = Path(text).expanduser().resolve()
    if suffix and not path.suffix:
        path = path.with_suffix(suffix)
    if not path.suffix:
        raise CliError("Add a file type, like model.obj")
    if path.exists():
        raise CliError("%s already exists. Pick another name." % path)
    if not path.parent.is_dir():
        raise CliError("The folder %s does not exist." % path.parent)
    return path


def table(rows, columns):
    if not rows:
        print("(none)")
        return
    lines = [columns] + [[str(r[c]) for c in columns] for r in rows]
    widths = [max(len(line[i]) for line in lines) for i in range(len(columns))]
    for line in lines:
        print("  ".join(v.ljust(w) for v, w in zip(line, widths)).rstrip())


def cmd_setup(a):
    HOME.mkdir(mode=0o700, exist_ok=True)
    shutil.copyfile(Path(__file__).with_name("listener.py"), LISTENER)
    print("Paste this into Rhino 7's command line and press Enter:\n")
    print('  _-RunPythonScript "%s"\n' % LISTENER)
    print("To start it every time, add the same line in Rhino under")
    print("Options > General > 'Run these commands every time Rhino starts'.")
    print("\nThen test it here with: rhino status")


def cmd_status(a):
    r = check(send("ping", a.timeout))["result"]
    if a.json:
        print(json.dumps(r, indent=2))
        return
    print("Connected to Rhino %s" % r["rhino"])
    print("File:  %s" % r["file"])
    print("Units: %s" % r["units"])
    if r["busy"]:
        print("Rhino is in the middle of a command.")


def cmd_run(a):
    out = check(send("command", a.timeout, macro=" ".join(a.command)))["output"]
    if out:
        print(out)


def cmd_py(a):
    if a.code is not None:
        code, name = a.code, "<cli>"
        args = ([a.file] if a.file else []) + a.args
    elif a.file == "-":
        code, name, args = sys.stdin.read(), "<stdin>", a.args
    elif a.file:
        path = Path(a.file).expanduser().resolve()
        try:
            code = path.read_text(encoding="utf-8-sig")
        except (OSError, UnicodeDecodeError) as e:
            raise CliError("Can't read %s: %s" % (path, e))
        name, args = str(path), a.args
    else:
        raise CliError("Give a script file, or code with -c")
    r = python(code, args, name, a.timeout)
    sys.stdout.write(r["output"])
    if r["result"] is not None:
        print(json.dumps(r["result"], indent=2))


def cmd_layers(a):
    rows = python(LAYERS, timeout=a.timeout)["result"]
    if a.json:
        print(json.dumps(rows, indent=2))
    else:
        table(rows, ["name", "objects", "visible", "locked"])


def cmd_objects(a):
    rows = python(OBJECTS, [a.layer], timeout=a.timeout)["result"]
    if a.json:
        print(json.dumps(rows, indent=2))
    else:
        table(rows, ["id", "type", "layer", "name"])


def cmd_shot(a):
    path = new_file(a.file, ".png")
    if path.suffix.lower() != ".png":
        raise CliError("Screenshots are saved as .png")
    try:
        width, height = (int(n) for n in a.size.lower().split("x"))
        if width < 1 or height < 1:
            raise ValueError
    except ValueError:
        raise CliError("Size should look like 1920x1080")
    python(SHOT, [str(path), str(width), str(height), a.view], timeout=a.timeout)
    finish(path)


def cmd_export(a):
    path = new_file(a.file)
    python(EXPORT, [str(path)], timeout=a.timeout)
    finish(path)


def finish(path):
    if not path.exists():
        raise CliError("Rhino finished, but no file was made at %s" % path)
    print("Saved %s" % path)


def cmd_stop(a):
    check(send("stop"))
    print("Listener stopped. Rhino is still open.")


def parser():
    p = argparse.ArgumentParser(prog="rhino", description=__doc__)
    p.add_argument("--timeout", type=float, default=60, metavar="SECONDS",
                   help="how long to wait for Rhino (default 60)")
    sub = p.add_subparsers(dest="cmd", required=True, metavar="command")

    def add(name, func, text):
        s = sub.add_parser(name, help=text, description=text)
        s.set_defaults(func=func)
        return s

    add("setup", cmd_setup, "show how to connect Rhino 7")
    s = add("status", cmd_status, "check the connection")
    s.add_argument("--json", action="store_true")
    s = add("run", cmd_run, "run a Rhino command")
    s.add_argument("command", nargs=argparse.REMAINDER,
                   help='for example "_-Line 0,0,0 10,0,0"')
    s = add("py", cmd_py, "run a Python script inside Rhino")
    s.add_argument("-c", dest="code", help="code to run")
    s.add_argument("file", nargs="?", help="script file, or - for stdin")
    s.add_argument("args", nargs=argparse.REMAINDER)
    s = add("layers", cmd_layers, "list layers")
    s.add_argument("--json", action="store_true")
    s = add("objects", cmd_objects, "list objects")
    s.add_argument("--layer", default="", help='full name, like "Walls::Outer"')
    s.add_argument("--json", action="store_true")
    s = add("shot", cmd_shot, "save a picture of a view")
    s.add_argument("file")
    s.add_argument("--view", default="", help="view name (default: active view)")
    s.add_argument("--size", default="1920x1080")
    s = add("export", cmd_export, "export the whole model (obj, stl, step, dwg...)")
    s.add_argument("file")
    add("stop", cmd_stop, "turn the listener off")
    return p


def main(argv=None):
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(errors="replace")  # old Windows consoles
    p = parser()
    a = p.parse_args(argv)
    if a.cmd == "run" and not a.command:
        p.error("give a Rhino command to run")
    try:
        a.func(a)
    except CliError as e:
        print("Error: %s" % e, file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        return 130
    return 0


if __name__ == "__main__":
    sys.exit(main())
