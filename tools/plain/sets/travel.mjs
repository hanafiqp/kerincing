// Travel: planes, vehicles, maps, luggage and the weather, as plain drawings.
import { P, R, C, dot, full, part, mv, cut, pair } from "../kit.mjs";

const SLASH = P("M6.5 6.5 L41.5 41.5");
const off = (markup, room) => cut(markup, SLASH, room) + part("mark", SLASH);

// ---- planes: from above, nose to the upper right; from the side for takeoff and landing ----
const PLANE = "M24 3.5 C26.6 3.5 28.3 6.2 28.3 9.5 L28.3 17.5 L43.5 26.5 L43.5 31.5 L28.3 27.5 L28.3 36 L33 39.8 L33 43.8 L24 41.3 L15 43.8 L15 39.8 L19.7 36 L19.7 27.5 L4.5 31.5 L4.5 26.5 L19.7 17.5 L19.7 9.5 C19.7 6.2 21.4 3.5 24 3.5 Z";
const SIDE = "M5 18.5 L9.3 18.5 L13.5 23 L21 23 L16.5 11.5 L21.5 11.5 L30.5 23 L38.5 23 C41.8 23 43.5 24.6 43.5 26.6 C43.5 28.6 41.8 30.2 38.5 30.2 L13 30.2 C10.6 30.2 9 29.2 8.1 27 Z";
const smallPlane = part("base", P(mv(PLANE, { a: 45, s: 0.82, x: -3.5, y: -3 })));
const jet = { verb: "ring", part: "base", pivot: [20, 21], amp: 7, cycles: 1, tone: "none", sfx: "jet" };
const signPop = { verb: "pop", part: "mark", scale: 1.2, sfx: "success", delay: 150 };
const slashPop = { verb: "pop", part: "mark", scale: 1.06, origin: "0% 0%", sfx: "off", delay: 150 };
const signTurn = { verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150 };

// ---- on the way ----
const FLAG = "M9 8 C14 5 19 5 24 8 C29 11 34 11 40 8 L40 27 C34 30 29 30 24 27 C19 24 14 24 9 27";
const PIN = "M24 43 C15 33.5 9 27 9 19.5 C9 11.2 15.7 4.5 24 4.5 C32.3 4.5 39 11.2 39 19.5 C39 27 33 33.5 24 43 Z";
const smallPin = part("base", part("pin", P(mv(PIN, { s: 0.92, x: -4, y: -1 })), C(20, 18.9, 4.6)));
const wave = { verb: "ring", part: "cloth", pivot: [9, 18], amp: 5, tone: "none" };
const pinUp = { verb: "slide", part: "pin", by: [0, -2], hold: 50, sfx: "touch" };

// ---- luggage and papers ----
const TINY = "M24 14 L25 21 L33.5 27 L25 26 L24.6 31 L27.5 33.8 L24 33 L20.5 33.8 L23.4 31 L23 26 L14.5 27 L23 21 Z"; // a plane too small for an outline

// ---- nature ----
const FLAME = "M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z";
const SUN = "M15 34 A9 9 0 0 1 33 34 M9.5 19.5 L11.5 21.5 M38.5 19.5 L36.5 21.5 M4.5 34 H7.5 M40.5 34 H43.5";
const SEA = part("sea", P("M9 42.5 H39"));

export default {
  airplane: { draw: [part("plane", P(mv(PLANE, { a: 45, s: 0.98, x: 1, y: -1 })))], motion: [{ verb: "slide", part: "plane", by: [2.5, -2.5], hold: 420, material: "none", sfx: "jet" }] },
  "airplane-takeoff": [part("plane", P(mv(SIDE, { a: -20, s: 0.98, y: -2 }))), P("M6 41.5 H42")],
  // It comes in from the upper left and settles.
  "airplane-landing": { draw: [part("plane", P(mv(SIDE, { a: 22, s: 0.98, y: -2 }))), P("M6 42 H42")], motion: [{ verb: "slide", part: "plane", by: [-4, -2.5], hold: 320, material: "none", sfx: "jet" }] },
  "airplane-check": { draw: [pair(smallPlane, "check")], motion: [jet, signPop] },
  "airplane-plus": { draw: [pair(smallPlane, "plus")], motion: [jet, signTurn] },
  "airplane-x": { draw: [pair(smallPlane, "x")], motion: [jet, { verb: "ring", part: "mark", pivot: [36.75, 36.75], style: "rattle", amp: 14, cycles: 3, tone: "none", sfx: "deny", delay: 150 }] },
  "airplane-clock": { draw: [pair(smallPlane, "clock", { room: 7.6 })], motion: [jet, { verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50 }] },
  "airplane-off": { draw: [off(part("base", P(mv(PLANE, { s: 0.98 }))), 5.4)], motion: [{ ...jet, pivot: [24, 24], amp: 3 }, slashPop] }, // nose up: at 45 degrees the slash would take the wings away
  "airplane-seat": { draw: [part("all", part("seat", P("M12.5 4.5 C9 4.5 6.8 7.3 7.6 10.6 L13.4 37 C14.2 40.8 16.6 43 20.5 43 H36.5 A4.5 4.5 0 0 0 36.5 34 H23.5 L18 9 C17.3 6.2 15.4 4.5 12.5 4.5 Z")), part("arm", P("M27 23.5 H39.5")))], motion: [{ verb: "ring", part: "all", pivot: [22, 43], amp: 4, cycles: 2, tone: "none", sfx: "motor" }] },
  "send-plane": { draw: [part("plane", P("M42.5 5.5 L28.5 42.5 L20.5 27.5 L5.5 19.5 Z M42.5 5.5 L20.5 27.5"))], motion: [{ verb: "slide", part: "plane", by: [3.5, -3.5], hold: 220, material: "whoosh", sfx: "swoosh" }] },

  // ---- vehicles ----
  taxi: [part("signGlow", P("M17 12 V5 H31 V12")), P("M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23 M11 38 V43 M37 38 V43"), part("lampL", dot(14, 30.5, 2.6)), part("lampR", dot(34, 30.5, 2.6))],
  metro: [P("M4.5 42.5 V24 A19.5 19.5 0 0 1 43.5 24 V42.5"), part("train", R(14, 13.5, 20, 22, 5), P("M14 24 H34 M18.5 35.5 L15 42.5 M29.5 35.5 L33 42.5"), part("lamps", dot(20, 29.8, 2.1), dot(28, 29.8, 2.1)))],
  tram: { draw: [part("tram", part("spark", P("M13 5 H35 M24 5 V12.5")), R(10, 12.5, 28, 23.5, 5), P("M10 24.5 H38 M17 36 V43 M31 36 V43"), dot(24, 30.3)), P("M7 43 H41")], motion: [{ verb: "light", glow: "spark", flicker: true, hold: 200, tone: "none" }, { verb: "ring", part: "tram", pivot: [24, 43], amp: 3, cycles: 2, tone: "none", sfx: "tram-bell", delay: 100 }] },
  ferry: { draw: [part("ship", P("M4.5 23 H43.5 L39.5 34.5 H8.5 Z M8.5 23 V13 H32 L35.5 23 M13 13 V6 H20 V13")), P("M4.5 43 C8 43 8 41 11 41 C14 41 14 43 17.5 43 C21 43 21 41 24 41 C27 41 27 43 30.5 43 C34 43 34 41 37 41 C40 41 40 43 43.5 43")], motion: [{ verb: "ring", part: "ship", pivot: [24, 34], amp: 4, cycles: 2, tone: "none", sfx: "ship-horn" }] },
  scooter: { draw: [part("scooter", C(11, 37, 5.5), C(37.5, 37, 5.5), P("M26 7.5 H31.5 L36 31.5 M33.2 16.5 C34 28 31 37 26 37 H16.5 M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37"))], motion: [{ verb: "slide", part: "scooter", by: [2.5, 0], hold: 420, material: "none", sfx: "engine" }] },
  helicopter: { draw: [part("heli", part("rotor", P("M14 6 H43")), P("M28.5 6 V15 M20 15 H30 C38 15 43.5 20.5 43.5 27 C43.5 31 41 33 37 33 H27 C21.5 33 18 29 16 24.5 L4.5 21 V13 M31 15 V24.5 H43 M26 33 V42 M36.5 33 V42 M19 42 H42"))], motion: [{ verb: "open", part: "rotor", hinge: [28.5, 6], mode: "fold", axis: "x", fold: 0.5, hold: 520, material: "soft", sfx: "rotor" }, { verb: "slide", part: "heli", by: [0, -2], hold: 450, material: "none", delay: 200 }] },
  truck: { draw: [part("truck", P("M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20 M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40 M28 36 H32"), C(16, 37, 4), C(36, 37, 4))], motion: [{ verb: "slide", part: "truck", by: [2, 0], hold: 420, material: "none", sfx: "engine" }] },
  "truck-check": { draw: [pair(part("base", P("M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5 M24 14 H31.5 L38.5 21 V31 H24"), C(13.5, 32, 4)), "check", { room: 5.8 })], motion: [{ verb: "slide", part: "base", by: [-1.5, 0], hold: 50, sfx: "engine" }, signPop] },

  // ---- on the way ----
  "fuel-pump": { draw: [P("M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5 M4.5 42.5 H33.5"), part("screen", P("M9 20 H29")), part("nozzle", P("M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10"))], motion: [{ verb: "slide", part: "nozzle", by: [0, -4], hold: 750, material: "drawer", sfx: "engine" }] },
  "traffic-light": { draw: [R(14, 4, 20, 40, 6), full("M14 12.5 H7 L14 20 Z M34 12.5 H41 L34 20 Z M14 27.5 H7 L14 35 Z M34 27.5 H41 L34 35 Z"), part("red", dot(24, 13, 3)), part("amber", dot(24, 24, 3)), part("green", dot(24, 35, 3))], motion: [0, 1, 2].map((i) => ({ verb: "pop", part: ["red", "amber", "green"][i], scale: 1.5, tone: "none", sfx: i ? "none" : "beep", delay: i * 380 })) },
  road: [part("road", P("M16.5 6 L6 42 M31.5 6 L42 42")), part("lines", P("M24 7 V11.5 M24 20 V26 M24 35 V41"))],
  compass: { draw: [C(24, 24, 18.5), part("needle", P("M32 16 L27.3 27.3 L16 32 L20.7 20.7 Z"))], motion: [{ verb: "spin", part: "needle", pivot: [24, 24], turns: 1, duration: 1100, sound: "whirr" }] },
  signpost: [part("up", P("M10 7 H34.5 L41 13.2 L34.5 19.5 H10 Z")), part("down", P("M38 25 H13.5 L7 31.2 L13.5 37.5 H38 Z")), P("M24 19.5 V25 M24 37.5 V43.5")],
  flag: { draw: [part("cloth", P(FLAG)), part("pole", P("M9 5 V43"))], motion: [{ ...wave, cycles: 3, sfx: "flap" }] },
  "flag-check": { draw: [pair(part("base", part("cloth", P(mv(FLAG, { s: 0.95, x: -1, y: -0.5 }))), part("pole", P("M8.75 5 V43"))), "check")], motion: [{ ...wave, cycles: 2, sfx: "touch" }, signPop] },
  map: { draw: [P("M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41 M17.5 7 V36"), part("flap", P("M30.5 12 L42 7 V36 L30.5 41 Z"))], motion: [{ verb: "open", part: "flap", hinge: [30.5, 24], mode: "fold", axis: "x", fold: 0.55, hold: 420, material: "paper" }] },
  "map-pin-plus": { draw: [pair(smallPin, "plus")], motion: [pinUp, signTurn] },
  "map-pin-check": { draw: [pair(smallPin, "check")], motion: [pinUp, signPop] },
  "map-pin-off": { draw: [off(part("base", part("pin", P(PIN), C(24, 19.5, 5))))], motion: [{ ...pinUp, by: [1.5, -1.5] }, slashPop] },
  anchor: { draw: [part("all", part("ring", C(24, 9, 4.5)), part("anchor", P("M24 13.5 V43.5 M15.5 21 H32.5 M5 32 L7.5 26 L13.5 28.5 M34.5 28.5 L40.5 26 L43 32 M7.5 26 C8.5 37 15 43.5 24 43.5 C33 43.5 39.5 37 40.5 26")))], motion: [{ verb: "slide", part: "all", by: [0, 2.5], hold: 50, sfx: "clink" }] },

  // ---- luggage and papers ----
  passport: { draw: [part("cover", R(9, 5.5, 30, 37, 5), C(24, 20, 6.5), P("M18 34.5 H30"))], motion: [{ verb: "open", part: "cover", hinge: [9, 24], mode: "fold", axis: "x", fold: 0.72, hold: 420, material: "soft" }] },
  "rolling-suitcase": [part("all", part("handle", P("M18 15 V9 A3.5 3.5 0 0 1 21.5 5.5 H26.5 A3.5 3.5 0 0 1 30 9 V15")), part("body", R(11, 15, 26, 24, 5), P("M20 23 V31 M28 23 V31")), part("wheels", P("M17 39 V43 M31 39 V43")))],
  "luggage-cart": { draw: [part("cart", P("M4.5 6.5 H8 A3.5 3.5 0 0 1 11.5 10 V35 H43.5"), part("bags", P("M19 35 V20 A3 3 0 0 1 22 17 H36 A3 3 0 0 1 39 20 V35 M25 17 V13 A3 3 0 0 1 28 10 H30 A3 3 0 0 1 33 13 V17")), dot(16.5, 42, 2.8), dot(37, 42, 2.8))], motion: [{ verb: "slide", part: "cart", by: [2, 0], hold: 420, material: "none", sfx: "skate" }, { verb: "ring", part: "bags", pivot: [29, 35], style: "rattle", amp: 2, tone: "none", delay: 80 }] },
  "boarding-pass": { draw: [part("pass", part("main", P("M34 9.5 H9 A4.5 4.5 0 0 0 4.5 14 V34 A4.5 4.5 0 0 0 9 38.5 H34"), full(mv(TINY, { a: 45, s: 0.85, x: -5.5 }))), part("stub", P("M34 9.5 H39 A4.5 4.5 0 0 1 43.5 14 V34 A4.5 4.5 0 0 1 39 38.5 H34 M34 18 V20.5 M34 27.5 V30")))], motion: [{ verb: "tear", a: "main", b: "stub", whole: "pass", hingeA: [34, 38.5], hingeB: [34, 38.5], angleA: -3, angleB: 4, driftB: [0.5, 1] }] },
  "parking-sign": [part("all", part("sign", R(8.5, 4.5, 31, 29, 5), P("M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5")), part("pole", P("M24 33.5 V43.5")))],
  keycard: [part("card", R(10, 5.5, 28, 37, 5), P("M18 14 H30"), part("lit", C(24, 28, 4), P("M24 32 V36")))],
  // ---- nature ----
  campfire: { draw: [part("flame", P(mv(FLAME, { s: 0.72, y: -7 }))), P("M7 36 L41 43.5 M41 36 L7 43.5")], motion: [{ verb: "ring", part: "flame", pivot: [24, 32], style: "rattle", amp: 3, tone: "none", sfx: "fire" }] },
  "beach-umbrella": { draw: [part("canopy", P(mv("M4.5 24 C4.5 12.5 13 5 24 5 C35 5 43.5 12.5 43.5 24 Z M15.5 24 C15.5 15.5 18.5 9 24 5 C29.5 9 32.5 15.5 32.5 24", { a: -24, s: 0.98, x: -0.5, y: 0.5 }))), P("M23.8 24.5 L31.9 43 M6 43 H42.5")], motion: [{ verb: "open", part: "canopy", hinge: [23.8, 24.5], angle: 9, flop: 0.35, hold: 220, material: "soft" }] },
  sunrise: { draw: [part("sun", P(SUN)), P("M24 16.5 V4.5 M18 10.5 L24 4.5 L30 10.5"), SEA], motion: [{ verb: "slide", part: "sun", by: [0, -2.5], hold: 300, sfx: "grow" }] },
  sunset: [part("sun", P(SUN)), P("M24 4.5 V16.5 M18 10.5 L24 16.5 L30 10.5"), SEA],
  umbrella: { draw: [part("canopy", P("M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z")), P("M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5")], motion: [{ verb: "open", part: "canopy", hinge: [24, 15], mode: "fold", axis: "x", fold: 0.5, hold: 260, material: "soft" }] },
  snowflake: [part("flake", ...[0, 60, 120].map((a) => P(mv("M24 4.5 L24 43.5 M18 7 L24 13 L30 7 M18 41 L24 35 L30 41", { a }))))],
  thermometer: [part("thermo", P("M17 26.3 V11.5 A7 7 0 0 1 31 11.5 V26.3 A10.5 10.5 0 1 1 17 26.3 Z"), dot(24, 33.7, 3.6), part("mercury", P("M24 16.5 V33")))],
  wind: { draw: [part("gustA", P("M5 15.5 H18.5 A5.2 5.2 0 1 0 13.3 10.3")), part("gustB", P("M5 24.5 H36.5 A6.8 6.8 0 1 0 30.3 14.8")), part("gustC", P("M10 33.5 H25 A5 5 0 1 1 20 38.5"))], motion: ["gustA", "gustB", "gustC"].map((part, i) => ({ verb: "slide", part, by: [2.5, 0], hold: 160, material: i ? "none" : "whoosh", ...(!i && { sfx: "wind" }), delay: i * 110 })) },
  droplet: { draw: [part("drop", P("M24 4.5 C30 12 38.5 20 38.5 29 C38.5 37.3 32 43.5 24 43.5 C16 43.5 9.5 37.3 9.5 29 C9.5 20 18 12 24 4.5 Z"))], motion: [{ verb: "slide", part: "drop", by: [0, 2.5], hold: 50, sfx: "drop" }] },
  flame: [part("out", P(FLAME))],
};
