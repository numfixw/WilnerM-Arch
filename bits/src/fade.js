// FadeContent waits for a scroll position. Recalculate it when the page changes height.
import { ScrollTrigger } from "gsap/ScrollTrigger";
export { default } from "./components/FadeContent.jsx";

let timer, height = 0;
new ResizeObserver(() => {
  if (document.body.offsetHeight === height) return;
  height = document.body.offsetHeight;
  clearTimeout(timer);
  timer = setTimeout(() => ScrollTrigger.refresh(), 150);
}).observe(document.body);
