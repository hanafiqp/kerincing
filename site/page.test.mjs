// node --test site/page.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STYLES } from "../studio/variants.js";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
test("the hanging icons stay hidden until the script gives them a size and a place", () => {
  const page = read("src/pages/index.astro"), css = read("src/styles/site.css"), script = read("src/scripts/chime.js");
  assert.match(page.match(/<span class="hung"[^>]*/)[0], / hidden /);
  assert.match(css, /\[hidden\] \{ display: none !important; \}/);
  const place = script.indexOf("el.style.width ="), show = script.indexOf("el.hidden = false");
  assert.ok(place > 0 && place < show, "size first, then show");
});
test("the page names as many styles as there are", () => {
  const word = { 10: "ten", 11: "eleven", 12: "twelve" }[STYLES.length];
  for (const text of [read("src/pages/index.astro"), read("../README.md")]) assert.match(text, new RegExp(`${word} (styles|looks)`, "i"));
});
