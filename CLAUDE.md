# Wilner Mera, architecture portfolio

Read this first. It is the project's memory between sessions.

## How the site is built

- Plain HTML, CSS and JavaScript on static hosting. No framework, and no build step for the site itself.
- `projects.js`: every project and its text, colour and images. Its top comment explains how to add one. `SIZES` at the bottom holds image dimensions.
- `app.js`: builds the home page lists and project pages from `projects.js`. Pages switch by address, such as `#balance`.
- `style.css`: all styling. `index.html`: the one real page.
- `img/`: each image is `name.webp` plus a smaller `name-s.webp`.
- To preview, run `python3 -m http.server` in this folder. Do not open the files directly, because the React Bits bridge needs a web server.

## Current look (keep it unless asked to change it)

White pages, wide bold Archivo titles, one strong colour per project (`color`, with `ink` for text on it), orange `#e4570b` as the site accent, square corners.

## React Bits bridge

`bits/` lets the plain site use React Bits components through `data-bit` attributes. Use the `portfolio-bits-bridge` skill before touching it. `bits-demo.html` shows it working. The live pages do not use it yet.

## Skills in this project

`.claude/skills/` has GSAP (8 official skills), React Bits, Lenis and `portfolio-bits-bridge`. The GSAP and Lenis libraries are not added to the site. The Lenis skill's examples use an old version (1.1.14), so check the current docs.

## Decisions so far

- Keep the site in plain HTML/CSS/JS and use the bridge, rather than converting it to React.
- Suggested, not approved yet: BlurText on the name, FadeContent on project images.

## Working with the owner

- Explain things in plain, short language and do the steps for them where possible.
- Check changes in a browser at desktop and phone width, and with reduced motion.
- When a decision is made or something important changes, update this file in the same commit.
