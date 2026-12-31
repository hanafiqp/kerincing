// More signs on a button: things on a circle and a square, and four more faces (a hexagon, a road sign, a round bubble, a dashed ring).
import { disc, box, poly, bow, fat, place, thick, turn, ngon, union } from "./shape.mjs";
import { STROKES } from "./marks.mjs";
import { NEW } from "./marks2.mjs";
import { CASH } from "./sets.mjs";

const same = (l) => l.split(" ").map((k) => [k]);
// Which group a sign goes to, so that no group gets too long.
const MEDIA = new Set("skip-next skip-back fast-forward rewind eject volume mic headphones infinity yen bitcoin cent rupiah at not-equal plus-minus pi sigma pie trend-up trend-down like dislike smile sad send chat cancel target crosshair cursor grid list filter copy layers sliders undo redo external log-in log-out".split(" "));
const ROOM = { heart: 1.6, star: 1.5, lock: 1.6, edit: 1.45, bolt: 1.6, search: 1.6, sync: 1.5, gear: 1.7, user: 1.5, clock: 1.5 }, TINT = { info: "#3F9BFF", question: "#9B6BFF" }, WORD = { gear: "settings", get: "download", put: "upload", sync: "refresh" };

export default ({ add, draw, colorOf, BASES, solid }) => {
  const tint = (k) => TINT[k] ?? colorOf(k), room = (k, f = 1) => ROOM[k] && { k: ROOM[k] * f };
  for (const k of NEW) if (k !== "hexagon") for (const base of ["circle", "square"]) add(`${k}-${base}`, MEDIA.has(k) ? `Signs on a ${base}` : `Things on a ${base}`, base, k, { color: tint(k), noun: base === "circle" ? "Button swells" : "Button presses", k: 1.86 });

  // ---- money of the world, and numbers above nine ----
  for (const [name, [strokes, w, color, sfx]] of Object.entries(CASH)) {
    if (!strokes.length) continue;
    STROKES[`${name}-money`] = { col: [color, "#FFC83D", "#5B7CFF"], says: `${name} rings up`, s: strokes.map((l) => l.map(([x, y]) => [(x - 24) / 4.5, (y - 24) / 4.5])), w: w / 8.6, step: () => ({ verb: "ring", pivot: "mid", amp: 12, cycles: 2, tone: "none", sfx }) };
    for (const base of ["circle", "square"]) add(`${name}-${base}`, "Currencies", base, `${name}-money`, { color, k: 1.9 });
  }
  for (let d = 10; d <= 20; d++) {
    const K = `n${d}`, two = [...String(d)].flatMap((c, i) => STROKES[c].s.map((l) => l.map(([x, y]) => [x * 0.74 + (i ? 2.35 : -2.35) + (d === 11 ? (i ? -0.5 : 0.7) : 0), y * 0.86])));
    STROKES[K] = { col: [["#5B7CFF", "#3F9BFF", "#16B8C4", "#2FC274", "#FF8F4A", "#FF5263", "#FF6FA5", "#9B6BFF"][d % 8], "#FFC83D"], says: "number chimes", s: two, w: 0.7, step: () => ({ verb: "ring", pivot: "mid", amp: 10, cycles: 1, tone: "bell", pitch: Math.round(1319 * 2 ** ((d - 9) / 12)) }) };
    for (const base of ["circle", "square"]) add(`number-${d}-${base}`, "Numbers & rings", base, K, { color: tint(K) });
  }

  // ---- more faces ----
  const face = (d) => (C) => ({ svg: `<g data-part="face1">${solid(d, C, 1.7)}`, glyph: `<g data-part="face1"><path d="${d}"/>`, line: `<g data-part="face1"><path class="s" d="${d}"/>`, close: "</g>", parts: { face1: null }, back: ["face1"], inside: "face1" });
  const HEX = ngon(6, 22, 30, 5), ROAD = poly(turn([[24, 2.4], [45.6, 24], [24, 45.6], [2.4, 24]], 0), 6);
  BASES.hexagon = { last: true, color: "#8B6CFF", body: "metal", size: 0.8, label: "Hexagon", at: [24, 24], k: 1.8, on: "face", noun: "Nut turns", under: "none", draw: (C) => ({ ...face(HEX)(C), steps: [{ verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" }] }) };
  BASES.roadsign = { color: "#FFAE1F", body: "metal", size: 1.4, label: "Road sign", at: [24, 24], k: 1.55, on: "face", noun: "Sign wobbles", under: "none", draw: (C) => ({ ...face(ROAD)(C), steps: [{ verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" }] }) };
  for (const k of "check x plus minus info question warning play pause heart star lock gear bolt user search code home".split(" ")) add(`${WORD[k] ?? k}-hexagon`, "Hexagon & road signs", "hexagon", k, { color: tint(k), ...room(k, 0.95) });
  for (const [k, name = k] of [["up", "arrow-up"], ["right", "arrow-right"], ["down", "arrow-down"], ["left", "arrow-left"], ...same("check x plus minus warning question info percent car bus train cancel food bed coffee")]) add(`road-sign-${name}`, "Hexagon & road signs", "roadsign", k, k === "x" || k === "cancel" ? { color: "#FF5263" } : k === "info" || k === "bed" || k === "food" || k === "coffee" ? { color: "#3F9BFF" } : {});

  const ROUND = "M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z";
  BASES.round = { color: "#16B8C4", body: "ui", size: 0.9, label: "Message circle", at: [24, 23], k: 1.7, on: "face", noun: "Bubble pops", under: "pop", draw: (C) => ({ ...face(ROUND)(C), steps: [{ verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%" }] }) };
  add("message-circle", "Round messages", "round", null, { noun: "Bubble pops up" });
  for (const k of "check x plus minus search question warning info heart star lock code user text more quote bolt dollar share edit gear bell phone play image left percent music smile".split(" ")) add(`message-circle-${{ left: "reply", ...WORD }[k] ?? k}`, "Round messages", "round", k, { color: ["#16B8C4", "#5B7CFF", "#FF6FA5", "#8B6CFF"][k.length % 4], ...room(k) });
  add("message-circle-off", "Round messages", "round", "off");

  // ---- a sign in a dashed ring or box: not there yet, or drop it here ----
  const RINGS = Array.from({ length: 8 }, (_, i) => thick(bow(24, 24, 19.6, i * 45 - 13, i * 45 + 13, 6), 5, 2.2)), BOXES = [0, 90, 180, 270].flatMap((a) => [thick(turn([[5.6, 14], [5.6, 5.6, 3], [14, 5.6]], a), 5, 2.2), thick(turn([[20.6, 5.6], [27.4, 5.6]], a), 5, 2.2)]);
  const inner = (k) => { const K = STROKES[k]; return [...(K.s?.length ? [fat(K.s.map((l) => l.map(([x, y]) => [24 + x * 2.3, 24 + y * 2.3])), 5.2)] : []), ...(K.f ?? []).map((d) => place(d, 0, 0, 2.3, 24, 24)), ...(K.dots ?? []).map(([x, y, r]) => disc(24 + x * 2.3, 24 + y * 2.3, r * 2.3))]; };
  const PLAIN = { check: [thick([[15, 24.8], [21.4, 31], [33.4, 17.6]], 6, 2.6)], x: [union(thick([[16.4, 16.4], [31.6, 31.6]], 6, 2.6), thick([[31.6, 16.4], [16.4, 31.6]], 6, 2.6))], plus: [union(thick([[24, 14], [24, 34]], 6, 2.6), thick([[14, 24], [34, 24]], 6, 2.6))], minus: [thick([[14, 24], [34, 24]], 6, 2.6)], question: [thick([...bow(24, 19.4, 5.4, -170, 60, 9), [24, 27]], 5.4, 2.4, 2), disc(24, 33.6, 3)], warning: [thick([[24, 13], [24, 26]], 6, 2.8), disc(24, 33.6, 3.3)] };
  const MOVE = { check: ["success", { verb: "pop", scale: 1.2 }], x: ["deny", { verb: "ring", pivot: [24, 24], style: "rattle", amp: 14, cycles: 3, tone: "none" }], plus: ["add", { verb: "spin", pivot: [24, 24], turns: 1, duration: 520 }], minus: ["remove", { verb: "slide", by: [-4, 0], hold: 80 }], question: ["query", { verb: "ring", pivot: [24, 34], amp: 14, cycles: 2, tone: "none" }], warning: ["alert", { verb: "ring", pivot: [24, 34], amp: 12, cycles: 3, tone: "none" }] };
  for (const k of "check x plus minus question warning up right down left play pause stop send mic user".split(" ").filter((k) => k !== "user")) for (const shape of ["circle", "square"]) {
    const word = { up: "arrow-up", right: "arrow-right", down: "arrow-down", left: "arrow-left" }[k] ?? k, K = STROKES[k], own = MOVE[k], step = own ? { ...own[1], sfx: own[0] } : (({ part, pivot, ...s }) => ({ ...s, ...(pivot && { pivot: [24, 24] }) }))(K.step(false)), color = colorOf(k);
    draw(`${word}-dashed-${shape}`, "Dashed signs", shape === "circle" ? "Dashes turn, the sign answers" : "Dashes tick, the sign answers", color, 0.7, [["dashes", shape === "circle" ? RINGS : BOXES, color === "#5B7CFF" ? "#FFAE1F" : "#5B7CFF"], ["sign", PLAIN[k] ?? inner(k)]], [shape === "circle" ? { verb: "spin", part: "dashes", pivot: [24, 24], turns: 0.25, duration: 400, sfx: "none" } : { verb: "pop", part: "dashes", scale: 1.05, tone: "none", sfx: "none" }, { part: "sign", ...step }], { accent: color === "#5B7CFF" ? "#FFAE1F" : "#5B7CFF" });
  }
  // A seal for what someone has earned.
  for (const k of "crown leaf flame like trophy moon sun globe target tag gift eye pin-off book anchor music camera cancel briefcase".split(" ")) if (STROKES[k]) add(`badge-${k}`, "Things on a circle", "badge", k, { color: tint(k), k: 1.6 });
  void box;
};
