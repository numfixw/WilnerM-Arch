# rhino-cli

Control an open Rhino 7 from your terminal. Needs Python 3.8 or newer.

## Set up

1. From this folder: `pip install .`
2. Run `rhino setup`. It prints one line.
3. Paste that line into Rhino 7's command line and press Enter.
4. Back in the terminal: `rhino status`

After updating, repeat steps 1 to 3.

## Use

| Type this | What it does |
|---|---|
| `rhino status` | Check the connection |
| `rhino run "_-Line 0,0,0 10,0,0"` | Run any Rhino command |
| `rhino py script.py` | Run a Python script inside Rhino |
| `rhino py -c "import rhinoscriptsyntax as rs; rs.AddSphere((0,0,0), 5)"` | Run a bit of Python |
| `rhino layers` | List layers |
| `rhino objects --layer Walls` | List objects |
| `rhino shot view.png --view Perspective` | Save a picture |
| `rhino export model.obj` | Export the whole model |
| `rhino stop` | Turn the connection off |

- Use the dash form of commands (`_-Layer`, not `_Layer`) so Rhino does not open a window and wait.
- Scripts run in Rhino 7's Python 2.7. Set `result = ...` to send data back as JSON.
- One Ctrl+Z in Rhino undoes a whole script.
- For slow jobs: `rhino --timeout 300 run ...`
- With two Rhino windows open, the CLI talks to the one that started the listener last.

## Safety

The listener only accepts connections from your own computer, and only with a
secret key it makes each time it starts. `run` and `py` can change or delete
anything in your model, so save first.
