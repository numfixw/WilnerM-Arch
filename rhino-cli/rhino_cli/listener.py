# -*- coding: utf-8 -*-
"""Runs INSIDE Rhino 7 (IronPython 2.7). Start it with _-RunPythonScript.

Listens on 127.0.0.1 only. Each connection carries one JSON line in and one
JSON line out. Every request must include the token written to
~/.rhino-cli/connection.json, so other programs and web pages cannot use it.
"""
import binascii
import json
import os
import socket
import sys
import threading
import traceback

import Rhino
import scriptcontext as sc
import System

HOME = os.path.join(os.path.expanduser("~"), ".rhino-cli")
INFO = os.path.join(HOME, "connection.json")
STICKY = "rhino_cli_listener"
MAX_REQUEST = 16 * 1024 * 1024


def to_json(value, depth=0):
    """json.dumps, but safe here: IronPython's own fails on letters like e-acute.

    Rhino types that JSON has no form for (Guid, Point3d...) become text.
    """
    if depth > 50:
        raise ValueError("result is nested too deeply, or contains itself")
    if value is None:
        return "null"
    if value is True:
        return "true"
    if value is False:
        return "false"
    if isinstance(value, int) or type(value).__name__ == "long":
        return str(value)
    if isinstance(value, float):
        if value != value or value in (float("inf"), float("-inf")):
            return '"%s"' % value
        return repr(value)
    if isinstance(value, dict):
        return "{%s}" % ",".join(
            to_json(str(k)) + ":" + to_json(v, depth + 1)
            for k, v in value.items())
    if isinstance(value, (list, tuple)):
        return "[%s]" % ",".join(to_json(v, depth + 1) for v in value)
    out = []
    for c in str(value):
        n = ord(c)
        out.append(c if 32 <= n < 127 and c not in '"\\' else "\\u%04x" % n)
    return '"%s"' % "".join(out)


class Output(object):
    """Collects what a script prints."""

    def __init__(self):
        self.parts = []

    def write(self, text):
        self.parts.append(text)

    def flush(self):
        pass

    def text(self):
        return "".join(self.parts)


def run_command(macro):
    before = Rhino.RhinoApp.CommandHistoryWindowText or ""
    ok = Rhino.RhinoApp.RunScript(macro, True)
    after = Rhino.RhinoApp.CommandHistoryWindowText or ""
    # Rhino trims long histories; then we can only return what is there.
    output = after[len(before):] if after.startswith(before) else after
    return {"ok": bool(ok), "output": output.strip(),
            "error": None if ok else "Rhino did not complete the command."}


def run_python(code, filename, args):
    out = Output()
    scope = {"__name__": "__main__", "__file__": filename, "result": None}
    folder = os.path.dirname(filename)
    old = (sys.stdout, sys.stderr, sys.argv, list(sys.path))
    doc = Rhino.RhinoDoc.ActiveDoc
    sc.doc = doc
    undo = doc.BeginUndoRecord("rhino-cli script") if doc else 0
    error = None
    try:
        sys.stdout = sys.stderr = out
        sys.argv = [filename] + args
        if folder:
            sys.path.insert(0, folder)
        try:
            exec(compile(code, filename, "exec"), scope)
        except SystemExit as e:
            if e.code not in (None, 0):
                error = str(e.code)
        except:  # noqa: E722 - .NET exceptions are not all Exception
            error = traceback.format_exc()
    finally:
        sys.stdout, sys.stderr, sys.argv = old[:3]
        sys.path[:] = old[3]
        if doc:
            if undo:
                doc.EndUndoRecord(undo)
            doc.Views.Redraw()
    return {"ok": error is None, "output": out.text(),
            "result": scope.get("result"), "error": error}


def handle(request):
    """Runs on Rhino's main thread."""
    op = request.get("op")
    if op == "ping":
        doc = Rhino.RhinoDoc.ActiveDoc
        return {"ok": True, "result": {
            "rhino": str(Rhino.RhinoApp.Version),
            "file": (doc.Path or "(not saved yet)") if doc else None,
            "units": str(doc.ModelUnitSystem) if doc else None,
            "busy": bool(Rhino.Commands.Command.InCommand())}}
    if Rhino.Commands.Command.InCommand():
        return {"ok": False, "error": "Rhino is busy with another command. "
                "Finish it or press Esc in Rhino, then try again."}
    if op == "command":
        return run_command(request["macro"])
    if op == "python":
        return run_python(request["code"], request.get("filename", "<cli>"),
                          request.get("args", []))
    return {"ok": False, "error": "Unknown request: %s" % op}


class Job(object):
    """One request, handed from the socket thread to Rhino's main thread."""

    def __init__(self, request):
        self.request = request
        self.done = threading.Event()
        self.lock = threading.Lock()
        self.started = False
        self.cancelled = False
        self.reply = None

    def run(self):
        with self.lock:
            if self.cancelled:
                return
            self.started = True
        # Encode here too: turning Rhino objects into text needs this thread.
        try:
            self.reply = to_json(handle(self.request))
        except:  # noqa: E722 - never let an error reach Rhino's UI loop
            self.reply = to_json({"ok": False, "error": str(sys.exc_info()[1])})
        self.done.set()

    def wait(self, seconds):
        self.done.wait(seconds)
        if self.done.is_set():
            return self.reply
        with self.lock:
            if not self.started:
                self.cancelled = True
                return to_json({"ok": False, "error":
                                "Rhino did not respond in time. "
                                "Nothing was run."})
        return to_json({"ok": False, "error":
                        "Still running in Rhino. Rhino may be waiting for "
                        "input: look at its command line, or press Esc there "
                        "to cancel."})


def on_main_thread(job):
    Rhino.RhinoApp.InvokeOnUiThread(System.Action(job.run))


class Listener(object):
    def __init__(self):
        self.token = binascii.hexlify(os.urandom(32)).decode("ascii")
        self.stopped = False
        self.server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.server.bind(("127.0.0.1", 0))
        self.server.listen(5)
        self.port = self.server.getsockname()[1]

    def start(self):
        if not os.path.isdir(HOME):
            os.makedirs(HOME)
        with open(INFO, "w") as f:
            f.write(json.dumps({"port": self.port, "token": self.token}))
        thread = threading.Thread(target=self.loop)
        thread.daemon = True
        thread.start()

    def stop(self):
        self.stopped = True
        try:
            self.server.close()
        except Exception:
            pass
        try:
            with open(INFO) as f:
                mine = json.loads(f.read()).get("token") == self.token
            if mine:
                os.remove(INFO)
        except Exception:
            pass

    def loop(self):
        while not self.stopped:
            try:
                conn, _ = self.server.accept()
            except Exception:
                break
            thread = threading.Thread(target=self.serve, args=(conn,))
            thread.daemon = True
            thread.start()

    def serve(self, conn):
        stop = False
        try:
            conn.settimeout(10)
            chunks, size = [], 0
            while True:
                data = conn.recv(65536)
                if not data:
                    return
                chunks.append(data)
                size += len(data)
                if size > MAX_REQUEST:
                    return
                if b"\n" in data:
                    break
            request = json.loads(b"".join(chunks).decode("ascii"))
            if request.get("token") != self.token:
                reply = to_json({"ok": False, "error": "Wrong token."})
            elif request.get("op") == "stop":
                reply, stop = to_json({"ok": True}), True
            else:
                job = Job(request)
                on_main_thread(job)
                reply = job.wait(float(request.get("timeout", 60)))
            conn.settimeout(30)
            conn.sendall((reply + "\n").encode("ascii"))
        except Exception:
            pass  # bad or dropped connection; keep listening
        finally:
            conn.close()
            if stop:
                self.stop()


def main():
    old = sc.sticky.get(STICKY)
    if old:
        old.stop()
    listener = Listener()
    listener.start()
    sc.sticky[STICKY] = listener
    print("rhino-cli is listening. Type 'rhino status' in your terminal.")


if __name__ == "__main__":
    main()
