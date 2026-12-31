// Hotel: rooms, front desk, housekeeping, food and garden, as plain drawings.
import { P, R, C, dot, full, part, mv, pair, cut } from "../kit.mjs";

const SLASH = P("M6 6 L42 42"); // "off": from corner to corner
const line = (x1, x2, y, h, n) => { // a wave of n halves from x1 to x2, h high
  const w = (x2 - x1) / n; let d = `M${x1} ${y}`;
  for (let i = 0; i < n; i++) { const x = x1 + i * w, s = i % 2 ? h : -h; d += ` C${+(x + w * 0.36).toFixed(2)} ${y + s} ${+(x + w * 0.64).toFixed(2)} ${y + s} ${+(x + w).toFixed(2)} ${y}`; }
  return d;
};

const petals = (x, y, q, r) => { // five round petals; q: how far the notches are from the middle
  const v = [0, 1, 2, 3, 4].map((i) => { const a = ((i * 72 - 36) * Math.PI) / 180; return `${(x + q * Math.sin(a)).toFixed(2)} ${(y - q * Math.cos(a)).toFixed(2)}`; });
  return `${v[0]} ${v.map((_, i) => `A${r} ${r} 0 1 1 ${v[(i + 1) % 5]}`).join(" ")}`;
};

// ---- the notification bell and its signs ----
const BELL = "M24 5.5 C16.5 5.5 11.5 11 11.5 18 L11.5 25 L7 33.5 L41 33.5 L36.5 25 L36.5 18 C36.5 11 31.5 5.5 24 5.5 Z", CLAPPER = "M19 40 C20 41.8 21.8 42.8 24 42.8 C26.2 42.8 28 41.8 29 40";
const bell = (o) => part("bell", P(o ? mv(BELL, o) : BELL), part("clapper", P(o ? mv(CLAPPER, o) : CLAPPER)));
const SMALL = { s: 0.92, x: -3.4, y: -1.4 };
const swing = (x, amp = 12) => ({ verb: "ring", part: "bell", pivot: [x, 7], amp, cycles: 2, tone: "bell", pitch: 1180 });

// ---- buildings and doors ----
const FLOOR = P("M5 42 H43"), FACADE = P("M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42 M4 42 H44");

export default {
  // ---- front desk ----
  door: { draw: [part("door", P("M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42"), dot(29, 25)), FLOOR],
    motion: [{ verb: "open", part: "door", hinge: [11, 26], mode: "fold", axis: "x", fold: 0.6, hold: 450, material: "hard" }] },
  "door-open": { draw: [part("frame", P("M27 9 H34 A4 4 0 0 1 38 13 V42")), part("leaf", P("M10 42 V9.5 L27 5 V42"), dot(19.5, 25)), part("floor", FLOOR)],
    motion: [{ verb: "open", part: "leaf", hinge: [10, 26], mode: "fold", axis: "x", fold: 0.7, hold: 350, sfx: "squeak" }] },
  key: { draw: [part("key", part("turn", C(15, 32.5, 9.5), P("M22 25.8 L42 6 M33.5 14.5 L40 21")))],
    motion: [{ verb: "slide", part: "key", by: [2, -2], hold: 700, material: "switch" }, { verb: "ring", part: "turn", pivot: [15, 32.5], amp: 10, cycles: 1, tone: "none", sfx: "shutter", delay: 150 }] },
  "hotel-building": [FACADE, part("sign", P("M19 14 V26 M29 14 V26 M19 20 H29")), P("M20 42 V34 H28 V42")],
  bell: { draw: [part("button", P("M24 16 V8.5 M18.5 8.5 H29.5")), part("dome", P("M7 33 A17 17 0 0 1 41 33 Z")), P("M4.5 41 H43.5")],
    motion: [{ verb: "press", part: "button", depth: 2.5 }, { verb: "ring", part: "dome", pivot: [24, 33], amp: 3.5, cycles: 2, tone: "bell", pitch: 1568, delay: 60 }] },
  "bell-notification": [bell()],
  "bell-off": { draw: [cut(bell(), SLASH), part("mark", SLASH)],
    motion: [swing(24, 6), { verb: "pop", part: "mark", scale: 1.08, sfx: "off", delay: 150 }] },
  "bell-plus": { draw: [pair(bell(SMALL), "plus")], motion: [swing(20.6, 9), { verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150 }] },
  "bell-check": { draw: [pair(bell(SMALL), "check", { room: 7.6 })], motion: [swing(20.6, 9), { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }] },

  // ---- bath ----
  shower: { draw: [P("M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5 M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z"), part("water", P("M19.5 34 V42 M28 34 V42 M36.5 34 V42"))],
    motion: [{ verb: "light", glow: "water", hold: 850, tone: "none", sfx: "water" }, { verb: "slide", part: "water", by: [0, 2], hold: 650, material: "none" }] },
  bathtub: { draw: [P("M4.5 25 H43.5 M7.5 25 V29.5 A9.5 9.5 0 0 0 17 39 H31 A9.5 9.5 0 0 0 40.5 29.5 V25 M14 39 L12.5 43 M34 39 L35.5 43"), P("M10.5 25 V11 A5.75 5.75 0 0 1 22 11"), part("water", dot(22, 17.6))],
    motion: [{ verb: "light", glow: "water", blink: 2, hold: 600, tone: "none", sfx: "water" }, { verb: "slide", part: "water", by: [0, 2], hold: 700, material: "none" }] },
  toilet: { draw: [P("M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24"), P("M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21"), part("lid", P("M21 24 H41"))],
    motion: [{ verb: "open", part: "lid", hinge: [21, 24], angle: -68, hold: 900, material: "hard" }] },
  "towel-stack": { draw: [P("M35 24 A8.5 8.5 0 0 1 35 41 H13 A8.5 8.5 0 0 1 13 24 M18 32.5 H43"), part("fold", P("M13 24 A8.5 8.5 0 0 1 13 7 H35 A8.5 8.5 0 0 1 35 24 Z M18 15.5 H43"))],
    motion: [{ verb: "open", part: "fold", hinge: [24, 24], mode: "fold", fold: 0.7, hold: 360, material: "soft" }] },
  bathrobe: { draw: [part("robe", P("M12.5 29.5 H4.5 L8 12.5 L17.5 5 H30.5 L40 12.5 L43.5 29.5 H35.5"), P("M12.5 19.5 V43 H35.5 V19.5 M17.5 5 L24 26 L30.5 5 M12.5 26 H35.5 M24 26 V43"))],
    motion: [{ verb: "ring", part: "robe", pivot: [24, 4], amp: 5, cycles: 3, tone: "none", sfx: "rustle" }] },
  slippers: { draw: ["left", "right"].map((n, i) => part(n, P(mv("M12.8 4.5 C17.5 4.5 20.3 8.5 20.3 15 C20.3 21 19.3 24 19.3 31 C19.3 39 17 43.5 12.8 43.5 C8.6 43.5 6.3 39 6.3 31 C6.3 24 5.3 21 5.3 15 C5.3 8.5 8.1 4.5 12.8 4.5 Z M5.8 22.5 C9.5 18.8 16.1 18.8 19.8 22.5", { x: i * 22.4 })))),
    motion: [{ verb: "slide", part: "left", by: [0, -3], hold: 120, material: "drawer" }, { verb: "slide", part: "right", by: [0, -3], hold: 120, material: "drawer", delay: 380 }] },

  // ---- room ----
  elevator: [R(6, 5, 36, 38, 5), part("up", P("M17 32 V16 M12.5 20.5 L17 16 L21.5 20.5")), P("M31 16 V32 M26.5 27.5 L31 32 L35.5 27.5")],
  stairs: [part("all", P("M5.5 42 V33 H14.7 V24 H23.8 V15 H33 V6 H42 V42 Z"))],
  "swimming-pool": [part("ladder", P("M14 26 V10.5 A5.5 5.5 0 0 1 19.5 5 H21 M31 26 V10.5 A5.5 5.5 0 0 1 36.5 5 H38 M14 12 H31 M14 19.7 H31")), part("water", P(line(4.5, 43.5, 34, 2.8, 4)), P(line(4.5, 43.5, 42, 2.8, 4)))],
  aircon: { draw: [R(4.5, 7, 39, 18.5, 5), part("flap", P("M13 17.5 H35")), part("air", P("M13 33 C13 36.5 10 37 10 41 M24 33 V41 M35 33 C35 36.5 38 37 38 41"))],
    motion: [{ verb: "light", glow: "air", hold: 900, tone: "hum" }, { verb: "slide", part: "air", by: [0, 2.5], hold: 600, material: "none" }] },
  tv: { draw: [part("antenna", P("M16 5.5 L24 13.5 L32 5.5")), R(4.5, 13.5, 39, 28.5, 5)],
    motion: [{ verb: "ring", part: "antenna", pivot: [24, 13.5], amp: 9, cycles: 2, tone: "none", sfx: "boot" }] },
  "desk-lamp": { draw: [P("M5 42.5 H24 M14 42.5 L8.5 25 L20.7 11.7"), P(mv("M13 21 C13 12.5 18 8 24 8 C30 8 35 12.5 35 21 Z", { a: -45, x: 8, y: -1 })), part("beam", P("M34 31.5 L36 35 M40.5 25 L44 27"))],
    motion: [{ verb: "light", glow: "beam", hold: 800, tone: "none" }] },
  sofa: { draw: [part("back", P("M9.5 21 V15 A5 5 0 0 1 14.5 10 H33.5 A5 5 0 0 1 38.5 15 V21 M24 10 V29")), P("M14 29 V25.5 A4.75 4.75 0 0 0 4.5 25.5 V32.5 A4 4 0 0 0 8.5 36.5 H39.5 A4 4 0 0 0 43.5 32.5 V25.5 A4.75 4.75 0 0 0 34 25.5 V29 Z M10.5 36.5 V40.5 M37.5 36.5 V40.5")],
    motion: [{ verb: "pop", part: "back", scale: 1.07, origin: "50% 100%", beats: 2, gap: 90, tone: "beat" }] },
  pillow: [part("pillow", part("puff", P("M5 11.5 C5 9 8 9 11 10 C19 8.6 29 8.6 37 10 C40 9 43 9 43 11.5 C43 14 41.6 16 42 18.5 C42.6 22 42.6 26 42 29.5 C41.6 32 43 34 43 36.5 C43 39 40 39 37 38 C29 39.4 19 39.4 11 38 C8 39 5 39 5 36.5 C5 34 6.4 32 6 29.5 C5.4 26 5.4 22 6 18.5 C6.4 16 5 14 5 11.5 Z M35 17.5 C32.5 18.5 30.5 20.5 29.5 23 M13 30.5 C15.5 29.5 17.5 27.5 18.5 25")))],
  "washing-machine": [part("machine", R(7, 5, 34, 38, 5), dot(14.8, 12.5), P("M26 12.5 H33"), part("drum", C(24, 28.5, 9), P(line(15, 33, 28.5, 2.4, 2))))],
  minibar: { draw: [part("door", R(6.5, 5, 35, 33.5, 5), P("M14.5 12.5 H33.5 L24 23 Z M24 23 V31 M19 31 H29"), P("M13.5 38.5 V43 M34.5 38.5 V43"))],
    motion: [{ verb: "open", part: "door", hinge: [6.5, 22], mode: "fold", axis: "x", fold: 0.65, hold: 600, material: "hard" }] },
  fridge: { draw: [part("door", R(10, 4.5, 28, 39, 5), P("M10 18.5 H38 M17.5 11 V12 M17.5 26 V32"))],
    motion: [{ verb: "open", part: "door", hinge: [10, 24], mode: "fold", axis: "x", fold: 0.65, hold: 600, material: "soft" }] },
  "do-not-disturb": [part("hanger", P("M19.8 13.5 A5.5 5.5 0 1 1 24 22.5 L15 25 A5 5 0 0 0 11 30 V39 A4.5 4.5 0 0 0 15.5 43.5 H32.5 A4.5 4.5 0 0 0 37 39 V17 A13 13 0 0 0 11.5 13.5 A4.15 4.15 0 0 0 19.8 13.5 Z M19 34 H29"))],

  // ---- housekeeping ----
  iron: [part("iron", P("M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17"), part("lamp", dot(27.5, 30.2)))],
  broom: { draw: [part("broom", P(mv("M24 1 L24 20 M15 27.5 C15 23 17.5 20 21 20 L27 20 C30.5 20 33 23 33 27.5 L36 41 L12 41 Z M15 27.5 L33 27.5 M24 27.5 L24 41", { a: 45, x: 0.4, y: 0 })))],
    motion: [{ verb: "ring", part: "broom", pivot: [41, 7], amp: 8, cycles: 3, tone: "none", sfx: "rustle" }] },
  vacuum: { draw: [P("M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2"), dot(10, 42, 2.6), dot(20.5, 42, 2.6), part("wand", P("M30.4 11.2 L37.5 42 M31.5 42 H43.5"))],
    motion: [{ verb: "ring", part: "wand", pivot: [30.4, 11.2], amp: 6, cycles: 3, tone: "none", sfx: "motor" }] },
  "spray-bottle": { draw: [P("M14 5.5 H29 A5 5 0 0 1 34 10.5 V14 H14 Z M22.5 14 V20 L17 27 V39 A4 4 0 0 0 21 43 H35 A4 4 0 0 0 39 39 V27 L34 20 V14"), part("trigger", P("M15 14 L12.5 21.5")), part("mist", dot(6, 5), dot(6, 13))],
    motion: [{ verb: "press", part: "trigger", hinge: [15, 14], angle: -16, hold: 160 }, { verb: "light", glow: "mist", hold: 350, tone: "none", sfx: "steam", delay: 70 }] },
  "hair-dryer": { draw: [P("M14 11 L24 7 H33 A10.5 10.5 0 0 1 33 28 H24 L14 24 Z M24 7 V28 M25.5 28 V39 A4 4 0 0 0 29.5 43 H31 A4 4 0 0 0 35 39 V28"), part("air", P("M4.5 9.5 L6.8 10.5 M4.5 17.5 H6.8 M4.5 25.5 L6.8 24.5"))],
    motion: [{ verb: "light", glow: "air", hold: 800, tone: "hum" }, { verb: "slide", part: "air", by: [-1.5, 0], hold: 600, material: "none" }] },
  hanger: [part("hanger", P("M18.5 11 A5.5 5.5 0 1 1 24 16.5 V21 M24 21 L42.2 33.4 C44.6 35.2 43.6 39 40.5 39 H7.5 C4.4 39 3.4 35.2 5.8 33.4 Z"))],

  // ---- food and drink ----
  "restaurant-front": { draw: [P("M6 42 V10 A4 4 0 0 1 10 6 H38 A4 4 0 0 1 42 10 V42 M4 42 H44"), part("dish", P("M13.4 14 V19 A5.4 5.4 0 0 0 24.2 19 V14 M18.8 14 V34 M34.5 14 V34"), full("M34.5 14 C31.5 16.5 30.5 21 31 26 H34.5 Z"))],
    motion: [{ verb: "pop", part: "dish", scale: 1.1, beats: 2, sfx: "success" }] },
  kettle: { draw: [P("M6 37.5 C6 26.5 12 20.5 21 20.5 C30 20.5 36 26.5 36 37.5 A4 4 0 0 1 32 41.5 H10 A4 4 0 0 1 6 37.5 Z M35.5 34 C40.5 33 38.5 25 43.5 23.5 M9.6 25.2 C5.5 0.5 36.5 0.5 32.4 25.2"), part("lid", P("M21 20.5 V15"))],
    motion: [{ verb: "ring", part: "lid", pivot: [21, 20.5], style: "rattle", amp: 10, tone: "phone", sfx: "bubble" }] },
  cocktail: { draw: [P("M6 10 H42 L24 29 Z M24 29 V43 M15.5 43 H32.5"), part("garnish", P("M23.5 18 L30.5 4.5"), dot(23.2, 18.2, 3))],
    motion: [{ verb: "ring", part: "garnish", pivot: [23.5, 18], amp: 14, cycles: 2, tone: "none", sfx: "water" }] },
  "wine-glass": [part("glass", P("M13.5 5.5 H34.5 L36 18 A12 12 0 0 1 12 18 Z M24 30 V42.5 M16 42.5 H32 M12.8 17 H35.2"))],
  "beer-mug": [P("M8 19 V38 A4 4 0 0 0 12 42 H27 A4 4 0 0 0 31 38 V19 M31 22 H36 A6 6 0 0 1 42 28 V31 A6 6 0 0 1 36 37 H31"), part("bubbles", P("M15.5 27 V34 M23.5 27 V34")), part("foam", P("M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z"))],
  "pizza-slice": [part("slice", P("M5.5 13.5 C16.5 4.5 31.5 4.5 42.5 13.5 L24 43 Z M10 20.7 C18.5 14.2 29.5 14.2 38 20.7"), dot(20, 24.6), dot(28, 26), dot(23.5, 33))],
  burger: { draw: [part("bun", P("M6 20.5 C6 11 13.5 6.5 24 6.5 C34.5 6.5 42 11 42 20.5 Z")), P(line(5, 43, 28, 3, 4)), P("M6 35 H42 A6.5 6.5 0 0 1 35.5 41.5 H12.5 A6.5 6.5 0 0 1 6 35 Z")],
    motion: [{ verb: "open", part: "bun", hinge: [6, 20.5], angle: -12, lift: [0, -1], hold: 520, material: "soft", sfx: "sizzle" }] },
  "birthday-cake": [P("M8 42 V27 A4 4 0 0 1 12 23 H36 A4 4 0 0 1 40 27 V42 M4.5 42 H43.5"), P(line(8, 40, 32.5, 3.4, 4)), P("M15 23 V15.5 M24 23 V15.5 M33 23 V15.5"), part("flames", dot(15, 8), dot(24, 8), dot(33, 8))],
  apple: { draw: [P("M24 16.5 C21 14.5 18.5 13.5 15.5 13.5 C9.5 13.5 6 18.5 6 25 C6 34 12 43 18 43 C20.5 43 22 41.7 24 41.7 C26 41.7 27.5 43 30 43 C36 43 42 34 42 25 C42 18.5 38.5 13.5 32.5 13.5 C29.5 13.5 27 14.5 24 16.5 Z"), part("leaf", P("M24 16.5 C24 9.5 27 5.5 33 4.5"))],
    motion: [{ verb: "ring", part: "leaf", pivot: [24, 16.5], amp: 16, cycles: 2, tone: "none", sfx: "rustle" }] },
  "chef-hat": [part("hat", P("M13 26 V42.5 H35 V26 M13 34.5 H35"), part("puff", P("M13 26 A8 8 0 1 1 15.3 11 A9.2 9.2 0 0 1 32.7 11 A8 8 0 1 1 35 26")))],

  // ---- garden ----
  leaf: [part("leaf", P("M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z M5.5 43 C10.5 34.5 17.5 27 28 19.5"))],
  tree: [part("crown", P("M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z")), P("M24 43.5 V21 M24 29 L30 23.5")],
  flower: [part("plant", P("M24 27 V43.5 M24 43 C25 39.5 28 37.7 34 37.7"), part("head", P(`M${petals(24, 18.8, 8, 5.5)} Z`), dot(24, 18.8)))],
};
