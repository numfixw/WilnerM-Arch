{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const img = (n, alt, sizes, lazy = true) => {
  const [w, h] = SIZES[n] || [];
  return `<img src="img/${n}.webp" srcset="img/${n}-s.webp 1000w, img/${n}.webp ${w || 2400}w" sizes="${sizes}"${w ? ` width="${w}" height="${h}"` : ""} alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}>`;
};
const widths = { wide: "100vw", half: "(max-width:760px) 100vw, 48vw", third: "(max-width:760px) 100vw, 31vw", mini: "160px" };

const YEARS = { 4: "Fourth year", 3: "Third year", 2: "Second year", 1: "First year", 0: "High school" };
const card = p =>
  `<a class="card ${p.size}" href="#${p.id}" style="--c:${p.color};--t:${p.ink || "#fff"}">${img(p.cover, p.alt, widths[p.size])}<div><h3>${esc(p.title)}</h3><p>${esc(p.line)}</p></div></a>`;
// Contents page: every project, numbered and grouped by year.
// Design studio projects get full entries; everything listed here gets a one-line entry.
const MINOR = ["bagneux", "digital-tools", "empty-homes", "one-liberty", "isolated-park", "shell"];
$("toc").innerHTML = [4, 3, 2, 1, 0].map(y => {
  const list = PROJECTS.filter(p => p.year === y);
  return list.length ? `<div class="toc-year"><h3>${YEARS[y]}</h3><ol>${list.map(p =>
    `<li class="${MINOR.includes(p.id) ? "mini" : ""}"><a href="#${p.id}" style="--c:${p.color};--t:${p.ink || "#fff"}"><b>${String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</b><span><strong>${esc(p.title)}</strong><small>${esc(p.line.split(". Tower view")[0])}</small></span>${img(p.cover, "", "120px")}</a></li>`).join("")}</ol></div>` : "";
}).join("");

$("grid").innerHTML = [4, 3, 2, 1, 0].map(y => {
  const list = PROJECTS.filter(p => p.year === y);
  return list.length ? `<h3 class="year">${YEARS[y]}</h3>` + list.map(card).join("") : "";
}).join("");

const steps = s => `<section><h2>${esc(s.title)}</h2><br><div class="steps">${s.steps.map(([label, from, size, end]) => {
  const k = 84 / s.max;
  return `<div class="${end || ""}"><span>${esc(label)}</span><i><u style="left:${from * k}%;width:${size * k}%"></u><b style="left:${(from + size) * k}%">${end ? size : "−" + size}</b></i></div>`;
}).join("")}</div><p class="note">${esc(s.note)}</p></section>`;

let shots = [], at = 0;
function project(p) {
  shots = p.body.filter(Array.isArray);
  let k = 0;
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const v = $("project-view");
  v.style.setProperty("--c", p.color);
  v.style.setProperty("--t", p.ink || "#fff");
  const lead = p.body[0][0] === p.cover ? "" : `<div class="lead">${img(p.cover, p.alt, "100vw", false)}${p.credit ? `<p class="credit">${esc(p.credit)}</p>` : ""}</div>`;
  v.innerHTML = `<div class="top"><h1>${esc(p.title)}</h1><dl>${Object.entries(p.facts).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>${lead}
  <div class="text"><p>${esc(p.text)}</p></div>
  <div class="figs">${p.body.map(b => {
    if (b.links) return `<div class="walks">${b.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div>`;
    if (b.h) return `<h2>${esc(b.h)}</h2>`;
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.steps) return steps(b);
    const [n, cap, size = "wide"] = b;
    return `<figure class="${size}"><button data-k="${k++}" aria-label="Enlarge: ${esc(cap)}">${img(n, cap, widths[size])}</button><figcaption>${esc(cap)}</figcaption></figure>`;
  }).join("")}</div>
  <div class="next"><a href="#work">All work</a><a href="#${next.id}" style="--nc:${next.color};--nt:${next.ink || "#fff"}">Next: ${esc(next.title)}</a></div>`;
}

function route() {
  const id = location.hash.slice(1), p = PROJECTS.find(x => x.id === id);
  if (id === "contact") return;
  if ($("viewer").open) $("viewer").close();
  $("home-view").hidden = !!p;
  $("project-view").hidden = !p;
  document.title = p ? p.title + ", Wilner Mera" : "Wilner Mera portfolio";
  if (p) project(p);
  const foot = document.querySelector("footer").style;
  foot.setProperty("--fc", p ? p.color : "");
  foot.setProperty("--ft", p ? p.ink || "#fff" : "");
  const spot = !p && (id === "contents" || id === "work" || id === "about") && $(id);
  if (spot) spot.scrollIntoView(); else scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", route);
route();

const show = i => {
  at = (i + shots.length) % shots.length;
  const [n, cap] = shots[at];
  $("v-img").src = `img/${n}.webp`; $("v-img").alt = cap; $("v-cap").textContent = cap;
};
$("project-view").addEventListener("click", e => {
  const b = e.target.closest("button[data-k]");
  if (b) { show(+b.dataset.k); $("viewer").showModal(); }
});
$("v-prev").onclick = () => show(at - 1);
$("v-next").onclick = () => show(at + 1);
$("v-close").onclick = () => $("viewer").close();
$("viewer").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
});
}
