// Tools, view and layout signs, clocks, media keys and the medicine box.
import { P, R, C, dot, full, part, mv } from "../kit.mjs";

// ---- shapes that can be turned: written with M, L and C only, so mv() takes them ----
const n = (v) => +v.toFixed(2);
/** An arc round (x, y), radius q, from angle a to b in degrees (0 = right, 90 = down), as curves. It goes on from the point before it. */
const arc = (x, y, q, a, b) => {
  const k = Math.ceil(Math.abs(b - a) / 90), s = ((b - a) / k) * (Math.PI / 180), h = (4 / 3) * Math.tan(s / 4) * q;
  return Array.from({ length: k }, (_, i) => {
    const t = (a * Math.PI) / 180 + i * s, u = t + s, [ct, st, cu, su] = [Math.cos(t), Math.sin(t), Math.cos(u), Math.sin(u)];
    return `C${n(x + q * ct - h * st)} ${n(y + q * st + h * ct)} ${n(x + q * cu + h * su)} ${n(y + q * su - h * cu)} ${n(x + q * cu)} ${n(y + q * su)}`;
  }).join(" ");
};
/** A box from (x, y) to (x2, y2) with corners q. */
const box = (x, y, x2, y2, q) => `M${x + q} ${y} L${x2 - q} ${y} ${arc(x2 - q, y + q, q, -90, 0)} L${x2} ${y2 - q} ${arc(x2 - q, y2 - q, q, 0, 90)} L${x + q} ${y2} ${arc(x + q, y2 - q, q, 90, 180)} L${x} ${y + q} ${arc(x + q, y + q, q, 180, 270)} Z`;
/** Lying things stand on their lower left end: their right end goes to the upper right. */
const turned = (d, o) => mv(d, { a: -45, ...o }), tilt = (d, o) => P(turned(d, o));

// ---- lens ----
const LENS = C(21, 21, 14.5), GRIP = P("M31.5 31.5 L42 42");
const lookRound = { verb: "slide", part: "base", by: [-2, -2], hold: 50, material: "whoosh", sfx: "touch" };

// ---- settings ----
const GEAR = (() => {
  const p = [];
  for (let k = 0; k < 8; k++) for (const [f, q] of [[-0.3, 15.2], [-0.17, 20], [0.17, 20], [0.3, 15.2]]) { const t = ((k + f) / 8) * 2 * Math.PI; p.push(`${n(24 + q * Math.sin(t))} ${n(24 - q * Math.cos(t))}`); }
  return P(`M${p.join(" L")} Z`);
})();

// ---- pin ----
const PIN = P("M17 5.5 H31 V17 L38 25 V29.5 H10 V25 L17 17 Z M24 29.5 V43"), SLASH = P("M6 6 L42 42");

// ---- speaker ----
const SPEAKER = P("M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z");

const pops = (names, sfx, scale = 1.15) => names.map((p, i) => ({ verb: "pop", part: p, scale, sfx: i ? "none" : sfx, ...(i && { delay: i * 110 }) }));

export default {
  // ---- look ----
  search: [part("glass", LENS, GRIP)],
  "search-check": { draw: [part("base", LENS, GRIP, part("mark", P("M14.5 21.5 L19 26 L27.5 16.5")))], motion: [lookRound, { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }] },
  "search-x": { draw: [part("base", LENS, GRIP, part("mark", P("M16 16 L26 26 M26 16 L16 26")))], motion: [lookRound, { verb: "ring", part: "mark", pivot: [21, 21], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }] },
  "zoom-in": { draw: [part("lens", LENS, GRIP, part("sign", P("M21 14.5 V27.5 M14.5 21 H27.5")))], motion: [{ verb: "pop", part: "lens", scale: 1.08, tone: "pop", sfx: "grow" }, { verb: "pop", part: "sign", scale: 1.2, tone: "none", delay: 60 }] },
  "zoom-out": [part("lens", LENS, GRIP, part("sign", P("M14.5 21 H27.5")))],

  // ---- the usual buttons ----
  "settings-gear": [part("gear", GEAR, C(24, 24, 6))],
  "trash-can": { draw: [part("lid", P("M6.5 12 H41.5 M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12")), P("M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12 M20 21 V33 M28 21 V33")],
    motion: [{ verb: "open", part: "lid", hinge: [41.5, 12], angle: 11, hold: 420, material: "hard" }] },
  "pencil-edit": { draw: [part("pencil", P("M31.5 7.5 A4.6 4.6 0 0 1 38 7.5 L40.5 10 A4.6 4.6 0 0 1 40.5 16.5 L16.5 40.5 L6 42 L7.5 31.5 Z M27 12 L36 21"))],
    motion: [{ verb: "ring", part: "pencil", pivot: [6, 42], style: "swing", amp: 6, cycles: 3, tone: "none", sfx: "rasp" }] },
  "save-disk": { draw: [part("disk", P("M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z M15 42 V29 H33 V42"), part("shutter", P("M16 6 V16 H28 V6")))],
    motion: [{ verb: "slide", part: "shutter", by: [-3, 0], hold: 300, material: "switch" }, { verb: "press", part: "disk", depth: 2, delay: 480, sfx: "beep" }] },
  "external-link": [P("M20 10 H12 A5 5 0 0 0 7 15 V36 A5 5 0 0 0 12 41 H33 A5 5 0 0 0 38 36 V28"), part("arrow", P("M22 26 L41 7 M28.5 7 H41 V19.5"))],
  pin: { draw: [part("pin", PIN)], motion: [{ verb: "slide", part: "pin", by: [0, -2.6], hold: 80, material: "drawer", sfx: "latch" }] },
  unpin: { draw: [part("pin", P("M20 5.5 H31 V17 L38 25 V29 M14 20.5 L10 25 V29.5 H20.5 M24 34 V43")), part("slash", SLASH)], motion: [{ verb: "slide", part: "pin", by: [0, -2], hold: 300, material: "none", sfx: "pop" }, { verb: "pop", part: "slash", scale: 1.06, tone: "none", sfx: "none", delay: 60 }] },
  "filter-funnel": [part("funnel", part("body", P("M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z")))],
  sort: [part("arrow", P("M13 7 V40 M5.5 32.5 L13 40 L20.5 32.5")), part("bar1", P("M27 9 H43")), part("bar2", P("M27 21 H38.5")), part("bar3", P("M27 33 H34"))],

  // ---- layout ----
  "layout-dashboard": { draw: [part("bar1", R(6, 6, 14.5, 20, 4)), part("bar2", R(27.5, 6, 14.5, 11, 4)), part("wide", R(6, 33, 14.5, 9, 4)), part("side", R(27.5, 24, 14.5, 18, 4))], motion: pops(["bar1", "bar2", "side", "wide"], "dots", 1.12) },
  "layout-grid": { draw: [part("tl", R(6, 6, 14.5, 14.5, 4)), part("tr", R(27.5, 6, 14.5, 14.5, 4)), part("br", R(27.5, 27.5, 14.5, 14.5, 4)), part("bl", R(6, 27.5, 14.5, 14.5, 4))], motion: pops(["tl", "tr", "br", "bl"], "dots", 1.15) },
  "layout-list": { draw: [R(5.5, 7, 13.5, 13.5, 4), R(5.5, 27.5, 13.5, 13.5, 4), part("row1", P("M27 9.5 H43 M27 18 H37")), part("row2", P("M27 30 H43 M27 38.5 H37"))],
    motion: [{ verb: "open", part: "row1", hinge: [25.1, 14], mode: "fold", axis: "x", fold: 0.3, hold: 60, sfx: "rows" }, { verb: "open", part: "row2", hinge: [25.1, 34], mode: "fold", axis: "x", fold: 0.3, hold: 60, delay: 110, sfx: "none" }] },
  "layout-sidebar": { draw: [R(5.5, 7.5, 37, 33, 6), part("side", P("M18 7.5 V40.5"))], motion: [{ verb: "slide", part: "side", by: [-4, 0], hold: 260, sfx: "latch" }] },
  layers: { draw: [part("top", P("M24 5 L43 15 L24 25 L5 15 Z")), part("middle", P("M5 24 L24 34 L43 24")), P("M5 33 L24 43 L43 33")],
    motion: [{ verb: "slide", part: "top", by: [0, -2.8], hold: 260, material: "none", sfx: "swoosh" }, { verb: "slide", part: "middle", by: [0, -1.4], hold: 260, material: "none", delay: 40 }] },
  "columns-2": [part("c1", R(6, 6, 14.5, 36, 4)), part("c2", R(27.5, 6, 14.5, 36, 4))],
  "rows-2": [part("c1", R(6, 6, 36, 14.5, 4)), part("c2", R(6, 27.5, 36, 14.5, 4))],
  fullscreen: [part("cornerTL", P("M6.5 17 V11.5 A5 5 0 0 1 11.5 6.5 H17")), part("cornerTR", P("M31 6.5 H36.5 A5 5 0 0 1 41.5 11.5 V17")), part("cornerBL", P("M17 41.5 H11.5 A5 5 0 0 1 6.5 36.5 V31")), part("cornerBR", P("M41.5 31 V36.5 A5 5 0 0 1 36.5 41.5 H31"))],
  minimize: [part("up", P("M41.5 6.5 L28 20 M28 8.5 V20 H39.5")), part("down", P("M6.5 41.5 L20 28 M8.5 28 H20 V39.5"))],
  maximize: [part("up", P("M28 20 L41 7 M29 7 H41 V19")), part("down", P("M20 28 L7 41 M7 29 V41 H19"))],
  "move-drag": { draw: [part("up", P("M24 26.6 V5.5 M18 11.5 L24 5.5 L30 11.5")), part("right", P("M21.4 24 H42.5 M36.5 18 L42.5 24 L36.5 30")), part("down", P("M24 21.4 V42.5 M18 36.5 L24 42.5 L30 36.5")), part("left", P("M26.6 24 H5.5 M11.5 18 L5.5 24 L11.5 30"))],
    motion: [["up", [0, -2.6]], ["right", [2.6, 0]], ["down", [0, 2.6]], ["left", [-2.6, 0]]].map(([p, by], i) => ({ verb: "slide", part: p, by, hold: 260, material: "none", ...(!i && { sfx: "nudge" }) })) },
  crop: [part("high", P("M13 5 V30 A5 5 0 0 0 18 35 H43")), part("low", P("M5 13 H30 A5 5 0 0 1 35 18 V43"))],

  // ---- switches ----
  "toggle-on": { draw: [R(4, 12, 40, 24, 12), part("knob", dot(32, 24, 6.7))], motion: [{ verb: "slide", part: "knob", by: [-16, 0], hold: 480, material: "switch", sfx: "stepup" }] },
  "toggle-off": { draw: [R(4, 12, 40, 24, 12), part("knob", C(16, 24, 4.8))], motion: [{ verb: "slide", part: "knob", by: [16, 0], hold: 480, material: "switch", sfx: "stepdown" }] },
  checkbox: [part("box", R(6, 6, 36, 36, 7), part("check", P("M15 24.5 L21.5 31 L33.5 17.5")))],

  // ---- time ----
  clock: [part("face", C(24, 24, 18.5), part("hands", P("M24 13.5 V24 L31 28")))],
  "history-clock": [part("rim", P("M8.5 6.5 V17 H19 M9 17 A17.5 17.5 0 1 1 7.8 27")), part("hands", P("M25 14.5 V24 L31.5 27.7"))],
  hourglass: [part("hourglass", P("M10.5 5.5 H37.5 M10.5 42.5 H37.5 M14 5.5 V13 C14 20 34 28 34 35 V42.5 M34 5.5 V13 C34 20 14 28 14 35 V42.5"))],
  stopwatch: [C(24, 27.5, 15), part("crown", P("M24 12.5 V5.5 M18.5 5.5 H29.5")), P("M35 16.5 L38 13.5"), part("hand", P("M24 27.5 V19"))],
  "alarm-clock": { draw: [part("clock", C(24, 26, 14.5), P("M24 18 V26 L29.5 29 M13.7 36.3 L9 41.5 M34.3 36.3 L39 41.5 M5.5 14.5 L13.5 6.5 M42.5 14.5 L34.5 6.5"))], motion: [{ verb: "ring", part: "clock", pivot: [24, 42], style: "rattle", amp: 5, tone: "phone", sfx: "phone-ring" }] },
  sun: { draw: [part("rays", P("M24 4.5 V7.5 M24 40.5 V43.5 M4.5 24 H7.5 M40.5 24 H43.5 M10.2 10.2 L12.3 12.3 M35.7 35.7 L37.8 37.8 M10.2 37.8 L12.3 35.7 M35.7 12.3 L37.8 10.2")), part("core", C(24, 24, 8))],
    motion: [{ verb: "spin", part: "rays", pivot: [24, 24], turns: 0.25, duration: 1300, sound: "none" }, { verb: "pop", part: "core", scale: 1.12, tone: "none", sfx: "glow" }] },

  // ---- sound and film ----
  volume: [part("speaker", SPEAKER), part("wave1", P("M32 17.5 C34.8 21.3 34.8 26.7 32 30.5")), part("wave2", P("M38 11 C44.3 18.7 44.3 29.3 38 37"))],
  mute: { draw: [part("speaker", SPEAKER), part("x", P("M32 18.5 L43 29.5 M43 18.5 L32 29.5"))], motion: [{ verb: "pop", part: "x", scale: 1.2, tone: "pop" }, { verb: "press", part: "speaker", depth: 1.8, hold: 260, delay: 60, sfx: "none" }] },
  pause: [part("bars", part("left", R(9, 7, 10.5, 34, 3)), part("right", R(28.5, 7, 10.5, 34, 3)))],
  stop: [part("square", R(7.5, 7.5, 33, 33, 5))],
  "skip-forward": [part("tri", P("M8 10.4 V37.6 A2.5 2.5 0 0 0 11.9 39.7 L31.3 26.1 A2.5 2.5 0 0 0 31.3 21.9 L11.9 8.3 A2.5 2.5 0 0 0 8 10.4 Z")), part("bar", P("M40 8 V40"))],
  rewind: { draw: [part("front", P("M20 12.5 V35.5 A2.3 2.3 0 0 1 16.2 37.2 L5.3 25.8 A2.6 2.6 0 0 1 5.3 22.2 L16.2 10.8 A2.3 2.3 0 0 1 20 12.5 Z")), part("back", P("M43 12.5 V35.5 A2.3 2.3 0 0 1 39.2 37.2 L28.3 25.8 A2.6 2.6 0 0 1 28.3 22.2 L39.2 10.8 A2.3 2.3 0 0 1 43 12.5 Z"))],
    motion: [{ verb: "slide", part: "front", by: [-2.5, 0], hold: 160, sfx: "swoosh" }, { verb: "slide", part: "back", by: [-2.5, 0], hold: 160, delay: 110, material: "none" }] },
  "record-circle": [part("face1", C(24, 24, 18), part("mark", dot(24, 24, 6.5)))],
  "film-reel": { draw: [part("reel", C(22.5, 22.5, 17), dot(22.5, 14, 3.4), dot(29.9, 26.8, 3.4), dot(15.1, 26.8, 3.4)), part("film", P("M22.5 39.5 H43"))], motion: [{ verb: "spin", part: "reel", pivot: [22.5, 22.5], turns: 1, dir: -1, duration: 900, sound: "whirr" }, { verb: "slide", part: "film", by: [1, 0], hold: 420, material: "none" }] },

  // ---- in the hand ----
  pen: { draw: [part("pen", tilt("M0 24 C9 20 14 13 26 12 L34 16.5 L34 31.5 L26 36 C14 35 9 28 0 24 Z M34 16.5 L43 16.5 L43 31.5 L34 31.5 M0 24 L15 24"), dot(20.5, 27.5, 3))], motion: [{ verb: "slide", part: "pen", by: [3, 0], hold: 380, material: "zip" }] },
  highlighter: { draw: [part("pen", tilt("M21 15 L40.5 15 C42.5 15 43.5 16 43.5 18 L43.5 30 C43.5 32 42.5 33 40.5 33 L21 33 L13 28.8 L13 19.2 Z", { x: -1, y: -1.5 }), full(turned("M13 19.2 L13 28.8 L3.5 28.8 L8.5 19.2 Z", { x: -1, y: -1.5 }))), part("band", P("M25 42.5 H42.5"))],
    motion: [{ verb: "slide", part: "pen", by: [3, 0], hold: 380, material: "none", sfx: "squeak" }, { verb: "light", glow: "band", delay: 80, hold: 500, tone: "none" }] },
  "paint-brush": { draw: [part("brush", P("M18 25.3 L35.5 7 A4 4 0 0 1 41.2 12.7 L22.8 30.3 M18 25.3 C12.5 25 9.5 28.5 9.5 33 C9.5 37 8 39 5.5 40.5 C9 43 14 43 17 42.3 C21.5 41.2 24 36.5 22.8 30.3 C22 27.3 20.5 25.5 18 25.3 Z"))],
    motion: [{ verb: "ring", part: "brush", pivot: [39, 9], style: "swing", amp: 7, cycles: 2, tone: "none", sfx: "swoosh" }] },
  palette: [part("board", P("M24 6 A18 18 0 1 0 24 42 C27.8 42 29 39.5 28 36.8 C26.5 33 28.6 29.5 32.5 29.5 H36.5 C40 29.5 42 27.5 42 24 C42 14 34 6 24 6 Z")), part("dabs", dot(14.5, 26, 2.9), dot(19, 15.8, 2.9), dot(30.5, 16.5, 2.9))],
  eraser: { draw: [part("eraser", tilt(`${box(6.5, 14, 41.5, 34, 4)} M20 14 L20 34`, { y: -2.5 })), P("M27 42 H43")], motion: [{ verb: "ring", part: "eraser", pivot: [19, 38], style: "rattle", amp: 5, tone: "none", sfx: "rasp" }] },
  ruler: { draw: [part("ruler", tilt(`${box(3, 15.5, 45, 32.5, 3)} M13.5 15.5 L13.5 22.5 M24 15.5 L24 22.5 M34.5 15.5 L34.5 22.5`))], motion: [{ verb: "ring", part: "ruler", pivot: [9, 39], style: "swing", amp: 6, cycles: 4, tone: "none", sfx: "boing" }] },
  scissors: { draw: [part("pieceA", C(12, 36, 6.3), P("M15.6 30.8 L33 5.5")), part("pieceB", C(36, 36, 6.3), P("M32.4 30.8 L15 5.5"))],
    motion: [{ verb: "open", part: "pieceA", hinge: [24, 18.6], angle: 9, hold: 160, sfx: "snip" }, { verb: "open", part: "pieceB", hinge: [24, 18.6], angle: -9, hold: 160, sfx: "none" }] },
  "magic-wand": { draw: [part("wand", tilt(`${box(1.5, 19.5, 33, 28.5, 2.5)} M24.5 19.5 L24.5 28.5`)), part("sparks", P("M14 5.5 V14.5 M9.5 10 H18.5 M38 29.5 V38.5 M33.5 34 H42.5"), dot(41, 8, 2.8))],
    motion: [{ verb: "ring", part: "wand", pivot: [8.5, 40.5], style: "swing", amp: 6, cycles: 2, tone: "none", sfx: "sparkle" }, { verb: "pop", part: "sparks", scale: 1.12, delay: 160, beats: 2, gap: 160, tone: "none" }] },
  wrench: { draw: [part("wrench", P(mv(`M19.5 3.4 L19.5 13.5 L28.5 13.5 L28.5 3.4 ${arc(24, 14, 11.5, -67, 64.2)} L29 41.5 ${arc(24, 41.5, 5, 0, 180)} L19 24.4 ${arc(24, 14, 11.5, 115.8, 247)} Z`, { a: 45, x: -1, y: 1 })))],
    motion: [{ verb: "ring", part: "wrench", pivot: [30, 18], style: "swing", amp: 10, cycles: 2, tone: "tick" }] },
  screwdriver: { draw: [part("driver", tilt(`M21.5 21 L28 16.5 L42.5 16.5 ${arc(42.5, 22, 5.5, -90, 0)} L48 26 ${arc(42.5, 26, 5.5, 0, 90)} L28 31.5 L21.5 27 Z M21.5 24 L6 24`), full(turned("M7.5 23.2 L1.8 21.6 L1.8 26.4 L7.5 24.8 Z")))], motion: [{ verb: "slide", part: "driver", by: [-2, 2], hold: 80, material: "none", sfx: "rasp" }, { verb: "slide", part: "driver", by: [-2, 2], hold: 80, material: "none", sfx: "rasp", delay: 700 }] },
  hammer: { draw: [part("hammer", P("M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19"))], motion: [{ verb: "open", part: "hammer", hinge: [24, 32], angle: 14, hold: 60, sfx: "clink", sfxAt: 420 }] },
  toolbox: { draw: [part("lid", P("M5 27 V21 A5 5 0 0 1 10 16 H38 A5 5 0 0 1 43 21 V27 Z M16 16 V11 A4 4 0 0 1 20 7 H28 A4 4 0 0 1 32 11 V16"), part("latchL", P("M15.5 24 V31")), part("latchR", P("M32.5 24 V31"))), P("M5 27 V36 A5 5 0 0 0 10 41 H38 A5 5 0 0 0 43 36 V27 Z")],
    motion: [{ verb: "open", part: "lid", hinge: [43, 27], angle: 9, latches: ["latchL", "latchR"], hold: 420, material: "hard" }] },

  // ---- health ----
  pill: { draw: [part("left", tilt(`M24 14.5 L11.3 14.5 ${arc(11.3, 24, 9.5, -90, -270)} L24 33.5 Z`)), part("right", tilt(`M24 14.5 L36.7 14.5 ${arc(36.7, 24, 9.5, -90, 90)} L24 33.5 Z`))],
    motion: [{ verb: "slide", part: "left", by: [-2.2, 2.2], hold: 420, material: "none" }, { verb: "slide", part: "right", by: [2.2, -2.2], hold: 420, material: "none", sfx: "pop" }] },
  syringe: { draw: [tilt("M0 24 L10 24 M32 17 L10 17 L10 31 L32 31 M32 13.5 L32 34.5"), part("plunger", tilt("M32 24 L44 24 M44 18 L44 30 M21.5 17 L21.5 31"))], motion: [{ verb: "slide", part: "plunger", by: [-3, 3], hold: 420, material: "none", sfx: "pop" }] },
  bandage: { draw: [part("tab", tilt(`${box(2, 15.5, 46, 32.5, 8)} M16 15.5 L16 32.5 M32 15.5 L32 32.5`), dot(21.6, 21.6, 2), dot(26.4, 26.4, 2))], motion: [{ verb: "open", part: "tab", hinge: [9, 39], angle: -9, hold: 480, material: "paper" }] },
  tooth: [part("tooth", P("M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z"))],
  brain: [part("left", P("M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z M14.8 20.5 A6 6 0 0 1 14.8 29")), part("right", P("M24 11 A5.5 5.5 0 0 1 34.7 11.5 A7 7 0 0 1 40.2 20 A7.5 7.5 0 0 1 39.7 31 A7 7 0 0 1 32.5 38.3 A4.8 4.8 0 0 1 24 37 Z M33.2 20.5 A6 6 0 0 0 33.2 29"))],
  "first-aid-kit": { draw: [part("body", R(5, 14, 38, 27, 5), P("M16 14 V10 A4 4 0 0 1 20 6 H28 A4 4 0 0 1 32 10 V14"), part("mark", P("M24 21 V34 M17.5 27.5 H30.5")))], motion: [{ verb: "press", part: "body", depth: 1.6, sfx: "latch" }, { verb: "pop", part: "mark", scale: 1.25, delay: 150, tone: "pop" }] },
};
