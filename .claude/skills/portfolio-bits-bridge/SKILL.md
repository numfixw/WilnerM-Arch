---
name: portfolio-bits-bridge
description: Use when adding, changing or removing a React Bits component (or any React component) on this portfolio, which is plain HTML/CSS/JS with no React. Covers the bridge in bits/, the data-bit attributes, turning projects.js data into component props, adding a new component, and rebuilding.
---

# Portfolio to React Bits bridge

The site is plain HTML, CSS and JavaScript on static hosting. `bits/` lets it use React Bits components without converting the site to React. Do not run `shadcn init` or add React to the site itself.

## Use a component

1. Load the bridge once, after `projects.js` and `app.js`:
   `<script type="module" src="bits/dist/bridge.js"></script>`
2. Name the component on a normal tag. Other `data-bit-*` attributes become its props:
   `<h1 data-bit="BlurText" data-bit-step-duration="0.5">Wilner Mera</h1>`

`step-duration` becomes `stepDuration`. Numbers, `true`/`false` and JSON are converted; everything else stays text.

| Component | What it receives |
|---|---|
| BlurText | The text inside the tag |
| FadeContent, SpotlightCard | The HTML inside the tag, kept as real nodes so links and click handlers still work |
| ChromaGrid, FlowingMenu | Projects from `projects.js`. Choose with `data-bit-ids="balance,shell"` or `data-bit-year="4"` |

Put useful HTML, such as a link, inside ChromaGrid and FlowingMenu tags. It shows if JavaScript fails.
`bits-demo.html` shows all five. It works for HTML that `app.js` adds later, too.

## Add another component

1. Copy the JS + CSS version from https://github.com/DavidHDev/react-bits (`src/content/`) into `bits/src/components/`. Install any new packages it imports, from inside `bits/`.
2. Add a line to `LOAD` in `bits/src/bridge.js`.
3. Add a line to `TRANSLATORS` in `bits/src/translate.js`: `wrap: true` if it takes children, or a new item mapping if it takes a list. Check the component's source for its exact item fields.
4. Add it to `bits-demo.html`. If it shows project data, add its name to the list in `translate.test.js`.

## Rebuild after any change in bits/src

`cd bits && npm install && npm test && npm run build`

Commit `bits/dist`: the live site loads it. Never edit `dist` by hand.

## Known traps

- Site CSS leaks into components. `.intro p` once shrank the BlurText title; `bits/src/bridge.css` fixes it. Compare the size before and after.
- ChromaGrid opened project links in a new tab. Our copy is changed on the `target=` line; keep that when updating it.
- ChromaGrid shows its own sample people if given an empty list, so `pick()` raises an error instead.
- Pages must be opened through a web server. Opening the file directly blocks module scripts.
- Check phone width, reduced motion and the browser console.
- React Bits is MIT + Commons Clause: fine to use on this site, not to resell or repackage the components.
