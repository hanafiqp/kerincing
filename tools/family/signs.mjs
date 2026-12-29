// Signs on a button: arrow-up-circle, play-square, 3-circle... and on a badge or a stop sign: badge-check, x-octagon.
import { ngon, seal } from "./shape.mjs";

const ARROWS = "up right down left up-right down-right down-left up-left".split(" ").map((d) => [d, `arrow-${d}`]);
const CHEVRONS = "up right down left".split(" ").flatMap((d) => [[`chevron-${d}`], [`chevrons-${d}`]]);
const same = (list) => list.split(" ").map((k) => [k]);
const BOTH = [...ARROWS, ...CHEVRONS, ...same("play pause stop record percent dollar euro pound divide equal slash asterisk hash more menu power heart star bookmark lock key code terminal edit bolt search share link sort move maximize minimize activity bell mail home phone cart flag camera"), ["get", "download"], ["put", "upload"], ["sync", "refresh"], ["gear", "settings"], ["type", "text"]];

export default ({ add, colorOf, BASES, solid }) => {
  // Marks with an outline of their own are drawn large, for a small badge: on a button they get some air.
  const ROOM = { heart: 1.6, star: 1.5, lock: 1.6, edit: 1.45, bolt: 1.6, search: 1.6, sync: 1.5, gear: 1.7, music: 1.4, user: 1.5, chart: 1.75 }, TINT = { info: "#3F9BFF", question: "#9B6BFF" };
  const sign = (base, group, [kind, name = kind], over = {}) => add(`${name}-${base}`, group, base, kind, { color: TINT[kind] ?? colorOf(kind), ...(ROOM[kind] && { k: ROOM[kind] }), noun: base === "circle" ? "Button swells" : "Button presses", ...over });
  for (const m of BOTH) { sign("circle", "Basic circles", m); sign("square", "Basic squares", m); }
  for (const m of same("music trash wifi bluetooth quote")) sign("circle", "Basic circles", m);
  for (const m of [...same("check user info warning question kanban chart")]) sign("square", "Basic squares", m);
  for (let d = 0; d <= 9; d++) { sign("circle", "Basic numbers", [String(d), `number-${d}`]); sign("square", "Basic numbers", [String(d), `number-${d}`]); }

  // A seal and a stop sign, as two more faces to put a sign on.
  const face = (d, line = d) => (C) => ({ svg: `<g data-part="face1">${solid(d, C, 1.7)}`, glyph: `<g data-part="face1"><path d="${d}"/>`, line: `<g data-part="face1"><path class="s" d="${line}"/>`, close: "</g>", parts: { face1: null }, steps: [], back: ["face1"], inside: "face1" });
  const SEAL = seal(24, 24, 20.8, 12, 0.07), OCT = ngon(8, 21.6, 22.5, 4.6);
  BASES.badge = { color: "#3F9BFF", body: "metal", size: 0.6, label: "Badge", at: [24, 24], k: 1.72, on: "face", noun: "Seal turns", under: "clink", draw: (C) => ({ ...face(SEAL)(C), steps: [{ verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "clink" }] }) };
  BASES.octagon = { last: true, color: "#FF5263", body: "metal", size: 1.6, label: "Octagon", at: [24, 24], k: 1.8, on: "face", noun: "Sign shudders", under: "none", draw: (C) => ({ ...face(OCT)(C), steps: [{ verb: "ring", part: "face1", pivot: [24, 24], style: "rattle", amp: 5, cycles: 2, tone: "none", sfx: "clink" }] }) };
  add("badge", "Basic badges", "badge", null);
  for (const [k, name] of [...same("check x plus minus percent dollar info question warning star heart bolt lock user"), ["gear", "settings"], ["down", "arrow-down"], ["up", "arrow-up"]]) add(`badge-${name ?? k}`, "Basic badges", "badge", k, { color: TINT[k] ?? colorOf(k), ...(ROOM[k] && { k: ROOM[k] * 0.86 }) });
  add("octagon", "Basic shapes", "octagon", null, { noun: "Sign shudders" });
  for (const [k, color] of Object.entries({ x: "#FF5263", minus: "#FF8F4A", plus: "#5B7CFF", check: "#2FC274", pause: "#FFB020", info: "#3F9BFF", question: "#9B6BFF" })) add(`${k}-octagon`, "Basic badges", "octagon", k, { color });
};
