// How alike do the icons sound? Runs every motion with a recording sound output (no audio),
// turns it into a fingerprint, and counts icons that cannot be told apart. Signs are left out:
// a plus sounds like a plus on every icon, on purpose (scheme.mjs).
// usage: node tools/sound/audit.mjs [studio folder] [--list]
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), dir = resolve(args.find((a) => !a.startsWith("--")) ?? "studio");
const load = (f) => import(pathToFileURL(`${dir}/${f}`));
const { runMotion } = await load("verbs.js"), { EXACT } = await load("sounds.js");
const sign = (i) => i.motion?.some((m) => EXACT.has(m.sfx));
let seed = 1;
Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const icons = [];
let signs = 0;
for (const f of readdirSync(`${dir}/icons`)) {
  if (!f.endsWith(".js") || /^(index|bundle|kit)\.js$/.test(f)) continue;
  const icon = (await load(`icons/${f}`)).default;
  if (sign(icon)) signs++; else icons.push(icon);
}
const semitone = (f) => Math.round(12 * Math.log2(f / 100));
const print = (icon) => {
  seed = 1; // the same dice for every icon, so only real differences count
  const ev = [];
  const sound = {
    tone: (t, f, d, p = {}) => ev.push({ t, f, d, g: p.gain ?? 0.4, k: "t" + (p.type ?? ""), a: p.pan ?? 0, b: p.panTo ?? p.pan ?? 0 }),
    voiced: (t, d, p = {}) => { const l = [p.f ?? 200].flat(); l.forEach((f, i) => ev.push({ t: t + (d * i) / l.length, f, d: d / l.length, g: p.gain ?? 0.3, k: "v" + Math.round([p.mouth?.[0] ?? p.formants?.[0]?.[0] ?? 600].flat()[0] / 200), a: p.pan ?? 0, b: p.panTo ?? p.pan ?? 0 })); },
    noise: (t, d, p = {}) => ev.push({ t, f: p.f ?? 1000, d, g: p.gain ?? 0.3, k: "n" + (p.filter ?? ""), a: p.pan ?? 0, b: p.panTo ?? p.pan ?? 0 }),
  };
  const ctx = { part: () => null, anim() {}, sound };
  icon.motion ? runMotion(ctx, icon.motion, icon) : icon.play(ctx);
  const loud = ev.filter((e) => e.g > 0.02);
  return {
    key: loud.map((e) => [e.k, semitone(e.f), Math.round(e.t * 50)]).sort().join("|"), // time to 20 ms
    timbre: [...new Set(loud.map((e) => [e.k, semitone(e.f)].join()))].sort().join("|"), // "the same sound, only faster" counts as alike
    moves: new Set(loud.flatMap((e) => [Math.round(e.a * 10), Math.round(e.b * 10)])).size > 1,
    silent: !loud.length,
  };
};
const rows = icons.map((i) => ({ name: i.name, group: i.group, ...print(i) })), heard = rows.filter((r) => !r.silent);
for (const [k, label] of [["key", "same sound, same timing"], ["timbre", "same sound, any timing "]]) {
  const by = new Map();
  for (const r of heard) by.set(r[k], [...(by.get(r[k]) ?? []), r]);
  const same = [...by.values()].filter((v) => v.length > 1).sort((a, b) => b.length - a.length);
  const cross = same.filter((v) => new Set(v.map((r) => r.group)).size > 1).flat().length;
  console.log(`${label}: ${same.flat().length} of ${heard.length} icons share it with another (${cross} across groups), largest set ${same[0]?.length ?? 0}`);
  if (args.includes("--list")) for (const v of same) console.log("  ", v.length, v.map((r) => r.name).slice(0, 12).join(" "));
}
console.log(`moves left/right: ${heard.filter((r) => r.moves).length} of ${heard.length}; silent: ${rows.length - heard.length}; signs left out: ${signs}`);
