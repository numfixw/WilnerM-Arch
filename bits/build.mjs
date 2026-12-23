// Turns src/ into plain JavaScript in dist/, which is what the website loads.
import { build } from "esbuild";
import { readFile, rm } from "node:fs/promises";

// Components import their own CSS. Make each stylesheet load along with its component.
const css = {
  name: "css-in-page",
  setup(b) {
    b.onLoad({ filter: /\.css$/ }, async ({ path }) => ({
      contents: `const s = document.createElement("style"); s.textContent = ${JSON.stringify(await readFile(path, "utf8"))}; document.head.append(s);`,
    }));
  },
};

await rm("dist", { recursive: true, force: true });
await build({
  entryPoints: ["src/bridge.js"],
  outdir: "dist",
  bundle: true,
  splitting: true,
  format: "esm",
  target: "es2022",
  jsx: "automatic",
  minify: true,
  legalComments: "linked",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [css],
  logLevel: "info",
});
