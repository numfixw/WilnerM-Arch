// The translator: website data in, React Bits props out. No React or page access here.

// HTML attributes are always text. Turn "80" into 80, "true" into true, "[1,2]" into a list.
export function toValue(text) {
  const t = text.trim();
  if (t === "" || t === "true") return true;
  if (t === "false") return false;
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return Number(t);
  if (/^[[{]/.test(t)) {
    try { return JSON.parse(t); } catch { console.warn("[bits] Not valid JSON, used as text:", t); }
  }
  return text;
}

// data-bit-spotlight-color="#e4570b" (dataset: bitSpotlightColor) becomes { spotlightColor: "#e4570b" }.
export function toProps(dataset) {
  const props = {};
  for (const [key, text] of Object.entries(dataset)) {
    if (/^bit[A-Z]/.test(key)) props[key[3].toLowerCase() + key.slice(4)] = toValue(text);
  }
  return props;
}

const words = text => text.replace(/\s+/g, " ").trim();
const photo = name => `img/${name}-s.webp`;

// How one entry in projects.js looks to each component that shows a list.
const chromaItem = p => ({ image: photo(p.cover), alt: p.alt, title: p.title, subtitle: p.line, accent: p.color, url: `#${p.id}` });
const menuItem = p => ({ text: p.title, image: photo(p.cover), link: `#${p.id}` });

// data-bit-ids="balance,shell" and data-bit-year="4" choose which projects to show.
export function pick(projects, { ids, year }) {
  let list = projects;
  if (ids !== undefined) {
    list = String(ids).split(",").map(id => {
      const found = projects.find(p => p.id === id.trim());
      if (!found) console.warn(`[bits] No project has the id "${id.trim()}"`);
      return found;
    }).filter(Boolean);
  }
  if (year !== undefined) list = list.filter(p => p.year === year);
  if (!list.length) throw new Error("no projects match");
  return list;
}

const fromProjects = (toItem, extra = () => ({})) => ({ ids, year, ...props }, { projects }) => {
  const items = pick(projects, { ids, year }).map(toItem);
  return { ...extra(items), ...props, items };
};

// One line per component. "wrap" means the HTML already inside the tag stays inside the component.
export const TRANSLATORS = {
  BlurText: { props: (props, { text }) => ({ ...props, text: words(text) }) },
  FadeContent: { wrap: true, props: props => props },
  SpotlightCard: { wrap: true, props: props => ({ theme: "light", ...props }) },
  ChromaGrid: { props: fromProjects(chromaItem, () => ({ theme: "light" })) },
  FlowingMenu: {
    props: fromProjects(menuItem, items => ({
      textColor: "#15171a", bgColor: "#ffffff", borderColor: "#d9dce0",
      marqueeBgColor: "#e4570b", marqueeTextColor: "#1b0a00",
      ariaLabel: "Projects", style: { height: items.length * 84 },
    })),
  },
};
