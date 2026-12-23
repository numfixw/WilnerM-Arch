// The bridge: finds data-bit="..." in the page and puts that React Bits component there.
// If a component is unknown or fails, the original HTML stays.
import { TRANSLATORS, toProps } from "./translate.js";

/* global PROJECTS */

const LOAD = {
  BlurText: () => import("./components/BlurText.jsx"),
  FadeContent: () => import("./fade.js"),
  SpotlightCard: () => import("./components/SpotlightCard.jsx"),
  ChromaGrid: () => import("./components/ChromaGrid.jsx"),
  FlowingMenu: () => import("./components/FlowingMenu.jsx"),
};

const seen = new WeakSet();
const live = new Map(); // element -> React root

async function mount(el) {
  const name = el.dataset.bit;
  try {
    if (!Object.hasOwn(LOAD, name)) throw new Error(`unknown component. Use one of: ${Object.keys(LOAD).join(", ")}`);
    const { props, wrap } = TRANSLATORS[name];
    const ready = props(toProps(el.dataset), {
      text: el.textContent,
      projects: typeof PROJECTS === "undefined" ? [] : PROJECTS,
    });
    const [{ render }, { default: Component }] = await Promise.all([import("./render.jsx"), LOAD[name]()]);
    if (!el.isConnected) return seen.delete(el);
    live.set(el, render(el, Component, ready, wrap, error => {
      live.delete(el);
      console.error(`[bits] ${name} failed, so the original HTML was kept:`, error);
    }));
  } catch (error) {
    console.error(`[bits] ${name} was not added, so the original HTML was kept:`, error);
  }
}

// Wait until an element is nearly on screen. Hidden views therefore load nothing.
const near = new IntersectionObserver(entries => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    near.unobserve(target);
    mount(target);
  }
}, { rootMargin: "200px" });

function scan(node) {
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const found = [...node.querySelectorAll("[data-bit]")];
  if (node.matches("[data-bit]")) found.unshift(node);
  for (const el of found) {
    if (seen.has(el)) continue;
    seen.add(el);
    near.observe(el);
  }
}

scan(document.body);

// app.js rebuilds the project page on every visit: add new components, clean up removed ones.
new MutationObserver(changes => {
  for (const { addedNodes } of changes) addedNodes.forEach(scan);
  for (const [el, root] of live) {
    if (el.isConnected) continue;
    live.delete(el);
    seen.delete(el);
    root.unmount();
  }
}).observe(document.body, { childList: true, subtree: true });
