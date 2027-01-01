// The generator must draw every family from the hand-drawn icons alone, and refuse a name used twice.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url)), HEADER = "// Written by tools/family";
// A copy of the repo's drawings to run the generator in.
const copy = (t) => {
  const dir = mkdtempSync(join(tmpdir(), "kerincing-family-")); t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const d of ["tools/family", "tools/sound", "tools/pen", "tools/draw"]) cpSync(join(root, d), join(dir, d), { recursive: true }); cpSync(join(root, "studio"), join(dir, "studio"), { recursive: true });
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  return { dir, icons: join(dir, "studio/icons"), make: (...a) => execFileSync(process.execPath, [join(dir, "tools/family/make.mjs"), ...a], { encoding: "utf8", stdio: "pipe" }) };
};
const generated = (dir) => readdirSync(dir).filter((f) => f.endsWith(".js") && readFileSync(join(dir, f), "utf8").startsWith(HEADER)).sort();

test("one run from the hand-drawn icons gives the files in the repo", (t) => {
  const { icons, make } = copy(t), want = generated(join(root, "studio/icons"));
  for (const f of generated(icons)) rmSync(join(icons, f));
  writeFileSync(join(icons, "old-name.js"), `${HEADER}/make.mjs.\nexport default {};`); // left over from an icon that was renamed
  assert.match(make(), /old-name.*kerincing index/s); // the index still names it
  assert.deepEqual(generated(icons), want);
  for (const f of want) assert.equal(readFileSync(join(icons, f), "utf8"), readFileSync(join(root, "studio/icons", f), "utf8"), f);
});

test("a name used twice stops the run, in every file", (t) => {
  const { dir, make } = copy(t), file = join(dir, "tools/family/basics.mjs"), was = readFileSync(file, "utf8");
  assert.ok(was.includes('one("minus"'));
  writeFileSync(file, was.replace('one("minus"', 'one("plus-circle"'));
  assert.throws(() => make(), /plus-circle is written twice/);
});

test("an unknown name is an error", (t) => assert.throws(() => copy(t).make("nope"), /nope/));

// Two icons may not be the same drawing with another name or color.
test("every icon has a drawing of its own", async () => {
  const { all } = await import("../../studio/icons/index.js"), seen = new Map(), twins = [];
  for (const i of all) { const d = [...i.glyph.matchAll(/class="([^"]+)"|\sd="([^"]+)"|<(circle|rect|ellipse)([^>]*)/g)].map((m) => (m[1] ?? m[2] ?? m[3] + m[4].replace(/\s?data-part="[^"]*"/, "")).replace(/\s+/g, " ")).join("|"); if (seen.has(d)) twins.push(`${seen.get(d)} = ${i.name}`); else seen.set(d, i.name); }
  assert.deepEqual(twins, []);
});

test("no two icons have the same label", async () => {
  const { all } = await import("../../studio/icons/index.js"), by = new Map();
  for (const i of all) by.set(i.label.toLowerCase(), [...(by.get(i.label.toLowerCase()) ?? []), i.name]);
  assert.deepEqual([...by.values()].filter((v) => v.length > 1), []);
});
test("a thing keeps its own words with a sign on it", async () => {
  const want = { "qr-code-check": "QR code check", "sim-card": "SIM card", "sim-card-lock": "SIM card lock", "tv-off": "TV off", "aircon-off": "Air conditioner off", "scales-justice-plus": "Scales of justice plus", "paw-print-off": "Paw print off" };
  for (const [name, label] of Object.entries(want)) assert.equal((await import(`../../studio/icons/${name}.js`)).default.label, label);
});
test("groups without a place in the studio's list come last", async () => {
  const { ORDER, inOrder } = await import("../../studio/order.js");
  assert.ok(ORDER.length > 99);
  assert.deepEqual(inOrder(["Not listed", ORDER.at(-1), ORDER[0]]), [ORDER[0], ORDER.at(-1), "Not listed"]);
});
test("names people already use keep their drawing", async () => {
  const { ALIASES } = await import("../../studio/aliases.js");
  assert.ok(ALIASES["x-circle"].includes("cancel-circle"));
  assert.ok(ALIASES["download-circle"].includes("save-circle"));
});

// The fun style draws marks in dark ink. On a dark shape of the same part they would be lost. (A mark in a part of its own is not seen here.)
test("no mark lies on a dark shape of its own part in the fun style", async () => {
  const { all } = await import("../../studio/icons/index.js"), lost = [];
  const dark = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 < 75; };
  for (const i of all) for (const [, part] of i.line.matchAll(/<g[^>]*>([\s\S]*?)<\/g>/g)) {
    let on = null; // the color of the shape below
    for (const [el] of part.matchAll(/<(?:path|circle|rect|ellipse)[^>]*>/g)) {
      const c = (el.match(/class="([^"]+)"/)?.[1] ?? "").split(" ");
      if (c.includes("s")) on = c.includes("lt") ? null : c.includes("ac") ? i.accent ?? i.color : i.color;
      else if (on && /^#[0-9a-f]{6}$/i.test(on) && dark(on)) { lost.push(i.name); break; }
    }
  }
  assert.deepEqual([...new Set(lost)], []);
});
