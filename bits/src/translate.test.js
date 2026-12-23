import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { TRANSLATORS, pick, toProps, toValue } from "./translate.js";

const code = await readFile(new URL("../../projects.js", import.meta.url), "utf8");
const projects = new Function(`${code};return PROJECTS`)();

test("attribute text becomes the right type", () => {
  const cases = [["80", 80], ["-0.5", -0.5], [".5", 0.5], ["true", true], ["", true], ["false", false],
    ["#15171a", "#15171a"], ["3 / 2", "3 / 2"], ["1e", "1e"], ["{oops", "{oops"]];
  for (const [text, want] of cases) assert.equal(toValue(text), want);
  assert.deepEqual(toValue('[1,"a"]'), [1, "a"]);
});

test("only data-bit-* attributes become props", () => {
  assert.deepEqual(toProps({ bit: "BlurText", bitStepDuration: "0.5", k: "3" }), { stepDuration: 0.5 });
});

test("text stays text, even when it looks like a number", () => {
  assert.equal(TRANSLATORS.BlurText.props({}, { text: "\n  2026 \n" }).text, "2026");
});

test("projects can be chosen by id, in the order given, and by year", () => {
  assert.deepEqual(pick(projects, { ids: "shell, balance" }).map(p => p.id), ["shell", "balance"]);
  assert.ok(pick(projects, { year: 4 }).every(p => p.year === 4));
  assert.ok(pick(projects, { year: 0 }).length);
  assert.throws(() => pick(projects, { ids: "nope" }));
});

test("every real project translates for every list component", () => {
  for (const name of ["ChromaGrid", "FlowingMenu"]) {
    const { items } = TRANSLATORS[name].props({}, { projects });
    assert.equal(items.length, projects.length);
    for (const item of items) for (const [k, v] of Object.entries(item)) assert.ok(v, `${name}.${k}`);
  }
});

test("attributes override the defaults", () => {
  assert.equal(TRANSLATORS.ChromaGrid.props({ theme: "dark" }, { projects }).theme, "dark");
});
