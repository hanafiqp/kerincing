// Devices, power, network, code and security.
import { P, R, C, dot, full, part, mv, pair, cut } from "../kit.mjs";
const r = (v) => +v.toFixed(2);
const SLASH = P("M7 7 L41 41"); // "off"
// the cloud of the icon "cloud"; open at the bottom for an arrow
const CLOUD = P("M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z");
const CLOUD_TOP = P("M13 33 A9.2 9.2 0 0 1 13 14.8 A11.8 11.8 0 0 1 35.6 13.5 A10 10 0 0 1 35 33");
const CAN = P("M5 10.5 C5 7.2 11.7 4.5 20 4.5 C28.3 4.5 35 7.2 35 10.5 C35 13.8 28.3 16.5 20 16.5 C11.7 16.5 5 13.8 5 10.5 Z M5 10.5 V34.5 C5 37.8 11.7 40.5 20 40.5 C28.3 40.5 35 37.8 35 34.5 V10.5 M5 22.5 C5 25.8 11.7 28.5 20 28.5 C28.3 28.5 35 25.8 35 22.5");
const CURSOR = "M6.5 6.5 L42 19 L26.5 26.5 L19 42 Z";
const ARM = P("M33 35.5 L24.5 21.5");
const KEY = "M18.5 20.5 L35.5 4.5 M28.5 11 L34 17"; // with a ring at 12.5, 26.5
const CASE = P("M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z M44.5 21 V27");
const BOLT = P("M24.5 7.5 L15.5 25 H28 L19 40.5");
const SHIELD = P("M24 4.8 L39.5 10.5 V22.5 C39.5 32.5 33 39.8 24 43.2 C15 39.8 8.5 32.5 8.5 22.5 V10.5 Z");
const FRAME = P("M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15 M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15 M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33 M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33");
const TRUNK = C(12, 10, 5.5) + C(12, 38, 5.5) + P("M12 15.5 V32.5"); // two commits on one line
// One hook of three: from the dot of the next one, along the edge of this one, and round it.
const hook = (k) => {
  const at = (i) => [24 + 13.8 * Math.sin((i * 2 * Math.PI) / 3), 26.8 - 13.8 * Math.cos((i * 2 * Math.PI) / 3)], [x, y] = at(k), [u, v] = at(k + 1), q = 8;
  const to = Math.atan2(v - y, u - x), a = to - Math.acos(q / Math.hypot(u - x, v - y)), b = a - (160 * Math.PI) / 180, on = (t) => `${r(x + q * Math.cos(t))} ${r(y + q * Math.sin(t))}`;
  return P(`M${r(u)} ${r(v)} L${on(a)} A${q} ${q} 0 0 0 ${on(b)}`) + dot(r(u), r(v), 2.8);
};
const beats = (names, scale, gap, sfx, origin = "50% 50%") => names.map((p, i) => ({ verb: "pop", part: p, scale, origin, delay: i * gap, tone: "none", sfx: i ? "none" : sfx }));
export default {
  power: [part("ring", P("M14 11.5 A17 17 0 1 0 34 11.5")), part("bar", P("M24 5.5 V22"))],
  server: [R(6, 7, 36, 14.5), part("led1", dot(14, 14.25)), R(6, 26.5, 36, 14.5), part("led2", dot(14, 33.75))],
  "database-plus": { draw: [pair(part("can", CAN), "plus")], motion: [{ verb: "press", part: "can", depth: 2 }, { verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150 }] },
  "database-check": { draw: [pair(part("can", CAN), "check")], motion: [{ verb: "press", part: "can", depth: 2 }, { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }] },
  "cloud-upload": [cut(CLOUD_TOP, P("M24 42 V22 M17 28.5 L24 21.5 L31 28.5")), part("arrow", P("M24 42 V22 M17 28.5 L24 21.5 L31 28.5"))],
  "cloud-download": [cut(CLOUD_TOP, P("M24 21.5 V41.5 M17 35 L24 42 L31 35")), part("arrow", P("M24 21.5 V41.5 M17 35 L24 42 L31 35"))],
  "cloud-check": [part("cloud", CLOUD, part("mark", P("M17 25.3 L22 30.3 L31 20.5")))],
  "cloud-off": [part("cloud", cut(CLOUD, SLASH), part("mark", SLASH))],
  "cloud-x": { draw: [part("cloud", CLOUD, part("mark", P("M19.3 21 L28.7 30.4 M28.7 21 L19.3 30.4")))], motion: [{ verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" }, { verb: "ring", part: "mark", pivot: [24, 25.7], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }] },
  cpu: [part("chip", R(11, 11, 26, 26), P("M18 4.5 V11 M30 4.5 V11 M18 37 V43.5 M30 37 V43.5 M4.5 18 H11 M4.5 30 H11 M37 18 H43.5 M37 30 H43.5"), part("glow", R(19.5, 19.5, 9, 9, 1)))],
  // the arm covers the hub, so the platter can whir without the ring running into the arm
  "hard-drive": { draw: [R(7, 4.5, 34, 39, 5), cut(C(24, 21, 9), ARM), part("platter", dot(24.5, 21.5, 1.9)), part("arm", ARM)], motion: [{ verb: "spin", part: "platter", pivot: [24.5, 21.5], turns: 2, duration: 1100 }, { verb: "ring", part: "arm", pivot: [33, 35.5], style: "swing", amp: 6, cycles: 2, tone: "tick", delay: 200 }] },
  monitor: { draw: [part("screenOn", R(4.5, 6.5, 39, 27, 5), P("M24 33.5 V41.5 M15.5 41.5 H32.5"))], motion: [{ verb: "pop", part: "screenOn", scale: 1.06, origin: "50% 100%", sfx: "boot", tone: "none" }] },
  laptop: { draw: [part("screen", R(8.5, 8.5, 31, 22.5)), part("deck", P("M4.5 39 H43.5"))], motion: [{ verb: "open", sfx: "boot", part: "screen", hinge: [24, 32.9], mode: "fold", fold: 0.3, hold: 180, material: "hard" }] },
  tablet: { draw: [part("app1", R(7, 4.5, 34, 39, 5), part("app2", P("M21 35.5 H27")))], motion: [{ verb: "press", part: "app1", depth: 2, sfx: "boot" }, { verb: "light", glow: "app2", blink: 2, hold: 300, tone: "none", delay: 120 }] },
  keyboard: [R(4, 8, 40, 32, 5), part("keyA", dot(13, 16.5)), dot(20.3, 16.5), part("keyB", dot(27.7, 16.5)), part("keyC", dot(35, 16.5)), dot(16.6, 24), dot(24, 24), dot(31.4, 24), part("space", P("M17 31.8 H31"))],
  "cursor-arrow": [part("pointer", P(CURSOR))],
  "cursor-click": [part("rays", P("M18.5 4.5 V9.5 M4.5 18.5 H9.5 M8.6 8.6 L12.1 12.1 M28.4 8.6 L25.6 11.4 M8.6 28.4 L11.4 25.6")), part("pointer", P(mv(CURSOR, { s: 0.7, x: 6.6, y: 6.6 })))],
  "ram-stick": { draw: [part("stick", R(4, 11, 40, 20), P("M11 31 V38 M19.7 31 V38 M28.3 31 V38 M37 31 V38"), part("m1", P("M14 18.5 V23.5")), part("m2", P("M24 18.5 V23.5")), part("m3", P("M34 18.5 V23.5")))], motion: [{ verb: "press", sfx: "click", part: "stick", depth: 3, hold: 900 }, ...beats(["m1", "m2", "m3"], 1.35, 180, "none").map((b) => ({ ...b, delay: b.delay + 250 }))] },
  "api-key": { draw: [part("key", pair(C(12.5, 26.5, 8.5) + P(KEY), "code", { mark: "code" }))], motion: [{ verb: "pop", sfx: "typing", part: "code", scale: 1.15, tone: "none" }, { verb: "press", sfx: "click", part: "key", depth: 2, delay: 380 }] },
  "wifi-router": { draw: [part("sig1", P("M24 28 V21.5")), R(5, 28, 38, 14), dot(14, 35), dot(22, 35), part("sig2", P("M18 15.2 A8.5 8.5 0 0 1 30 15.2")), part("sig3", P("M12.3 8.3 A16.5 16.5 0 0 1 35.7 8.3"))], motion: beats(["sig2", "sig3"], 1.16, 170, "beep", "50% 100%") },
  "power-plug": { draw: [part("plug", P("M17 5 V14 M31 5 V14 M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z M24 34.5 V43.5"))], motion: [{ verb: "slide", part: "plug", by: [0, -2.5], hold: 700, material: "switch" }] },
  "cable-usb": { draw: [part("plug", P("M14 19.5 V8.5 A3 3 0 0 1 17 5.5 H31 A3 3 0 0 1 34 8.5 V19.5"), dot(20.5, 12.5), dot(27.5, 12.5), P("M10 19.5 H38 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 Z M24 34.5 V43.5"))], motion: [{ verb: "slide", sfx: "click", sfxAt: 90, part: "plug", by: [0, -3], hold: 420, material: "switch" }, { verb: "pop", sfx: "success", part: "plug", scale: 1.04, delay: 760, tone: "none" }] },
  battery: { draw: [CASE, part("cell1", P("M12.5 21 V27")), part("cell2", P("M21.75 21 V27")), part("cell3", P("M31 21 V27"))], motion: beats(["cell1", "cell2", "cell3"], 1.4, 180, "boot") },
  "battery-charging": [part("case", cut(CASE, BOLT)), part("cell1", BOLT)],
  "battery-low": [part("case", CASE), part("level", P("M12.5 21 V27"))],
  "battery-full": [part("case", CASE), part("level", full("M12.5 21.5 H31 V26.5 H12.5 Z"))],
  "signal-bars": [part("b1", P("M7.5 41 V35.5")), part("b2", P("M18.5 41 V26.5")), part("b3", P("M29.5 41 V17")), part("b4", P("M40.5 41 V7"))],
  terminal: [R(4.5, 7, 39, 34, 5), part("prompt", P("M13 17.5 L19.5 24 L13 30.5")), part("cursor", P("M26 31 H34.5"))],
  "code-brackets": { draw: [part("lt", P("M14.5 12.5 L4.5 24 L14.5 35.5")), P("M27 7.5 L21 40.5"), part("gt", P("M33.5 12.5 L43.5 24 L33.5 35.5"))], motion: [{ verb: "slide", part: "lt", by: [2, 0], hold: 60, material: "switch", sfx: "pair" }, { verb: "slide", part: "gt", by: [-2, 0], hold: 60, material: "none" }] },
  bug: { draw: [part("beetle", R(14, 14, 20, 28.5, 10), P("M16 5.5 L20 14.5 M32 5.5 L28 14.5 M14 23 L6.5 18.5 M14 30 H5 M15.5 36.5 L7.5 41.5 M34 23 L41.5 18.5 M34 30 H43 M32.5 36.5 L40.5 41.5 M24 25 V33"))], motion: [{ verb: "ring", part: "beetle", pivot: [24, 28], style: "rattle", amp: 6, tone: "none", sfx: "buzz" }] },
  "git-branch": [part("trunk", TRUNK), part("branch", C(36, 14, 5.5), P("M36 19.5 C36 25.5 32.5 27.5 26 27.5 H12"))],
  "git-commit": { draw: [part("node", C(24, 24, 10), P("M4.5 24 H14 M34 24 H43.5"))], motion: [{ verb: "slide", part: "node", by: [-2, 0], hold: 80, material: "switch", sfx: "ping" }, { verb: "pop", part: "node", scale: 1.06, delay: 420, sfx: "none" }] },
  "git-pull-request": { draw: [part("trunk", TRUNK), part("branch", C(36, 38, 5.5), P("M36 32.5 V15.5 A5.5 5.5 0 0 0 30.5 10 H25.5 M31 4.5 L25.5 10 L31 15.5"))], motion: [{ verb: "slide", part: "branch", by: [-2, 0], hold: 120, material: "whoosh", sfx: "glide" }, { verb: "pop", part: "trunk", scale: 1.05, delay: 260, sfx: "none" }] },
  webhook: { draw: [part("up", hook(0)), part("right", hook(1)), part("left", hook(2))], motion: [{ verb: "pop", part: "up", scale: 1.08 }, { verb: "pop", part: "right", scale: 1.08, delay: 150, tone: "none", sfx: "click" }, { verb: "pop", part: "left", scale: 1.08, delay: 300, tone: "none", sfx: "click" }] },
  bot: [part("bot", R(6.5, 15, 35, 27, 6), P("M24 15 V8.5"), dot(24, 6.5, 2.8), P("M17.5 24 V26.5 M30.5 24 V26.5 M19 34 H29"))],
  shield: [part("shield", SHIELD)],
  "shield-check": [part("shield", SHIELD, part("mark", P("M17 24 L22 29 L31.5 18.5")))],
  "shield-x": { draw: [part("shield", SHIELD, part("mark", P("M18.5 18 L29.5 29 M29.5 18 L18.5 29")))], motion: [{ verb: "press", part: "shield", depth: 2, sfx: "clink" }, { verb: "ring", part: "mark", pivot: [24, 23.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }] },
  "shield-lock": { draw: [part("shield", SHIELD, part("mark", full("M18.5 24 H29.5 V30 H18.5 Z"), part("shackle", P("M19.5 24 V19 A4.5 4.5 0 0 1 28.5 19 V24"))))], motion: [{ verb: "press", part: "shield", depth: 2, sfx: "clink" }, { verb: "slide", part: "shackle", by: [0, -2.4], hold: 320, sfx: "latch", delay: 150 }] },
  "shield-warning": [part("shield", SHIELD, part("mark", P("M24 15 V24.5"), dot(24, 32.5, 2.7)))],
  "lock-open": { draw: [part("case", R(8, 21, 32, 21, 6), P("M24 29.5 V34")), part("shackle", P("M15 21 V15 A9 9 0 0 1 32.2 11.4"))], motion: [{ verb: "ring", part: "shackle", pivot: [15, 21], style: "swing", amp: 8, cycles: 1, tone: "tick" }, { verb: "press", part: "case", depth: 1, delay: 80 }] },
  fingerprint: { draw: [part("pad", P("M24 21.5 C24 30 23 37 20.5 43 M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42 M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5"))], motion: [{ verb: "press", part: "pad", depth: 1.6, sfx: "beep" }, { verb: "pop", part: "pad", scale: 1.06, sfx: "success", delay: 450 }] },
  "face-scan": [part("frame", FRAME), part("face", P("M18 18 V20.5 M30 18 V20.5 M16.5 28.5 C18.2 31.5 20.8 33 24 33 C27.2 33 29.8 31.5 31.5 28.5"))],
  scan: [part("frame", FRAME), part("inside", P("M13.5 24 H34.5"))],
  "password-field": { draw: [R(3.5, 12.5, 41, 23, 5), part("d1", dot(12.5, 24, 2.7)), part("d2", dot(20.3, 24, 2.7)), part("d3", dot(28.1, 24, 2.7)), part("caret", P("M35.8 20.5 V27.5"))], motion: [...beats(["d1", "d2", "d3"], 1.45, 130, "typing"), { verb: "light", glow: "caret", blink: 3, hold: 250, tone: "none" }] },
  "link-broken": [part("link1", P("M22.3 14.3 L27.3 9.3 A8 8 0 0 1 38.7 20.7 L33.7 25.7")), part("link2", P("M25.7 33.7 L20.7 38.7 A8 8 0 0 1 9.3 27.3 L14.3 22.3")), part("snapA", P("M15 5 V9.5 M5 15 H9.5")), part("snapB", P("M33 38.5 V43 M38.5 33 H43"))],
  rss: [part("dot", dot(10, 38, 3.8)), part("waves", P("M7.5 22 A18.5 18.5 0 0 1 26 40.5 M7.5 7.5 A33 33 0 0 1 40.5 40.5"))],
  "wifi-off": [part("signal", cut(P("M5 19 C16 8.5 32 8.5 43 19 M10.5 29.5 C18 20.8 30 20.8 37.5 29.5") + dot(24, 38, 2.8), SLASH, 5.4), part("slash", SLASH))],
  cookie: [part("cookie", P("M24 5.5 A18.5 18.5 0 1 0 42.5 24 A7 7 0 0 1 33.8 15 A7 7 0 0 1 24 5.5 Z"), dot(16.5, 19, 2.7), dot(17, 31, 2.7), dot(29, 32.5, 2.7), dot(26, 23.5, 2.7)), part("crumb", dot(40, 9.5, 2.7))],
  bulb: [part("bulb", P("M17.5 33.5 C17.5 27.5 10.5 26 10.5 18 A13.5 13.5 0 0 1 37.5 18 C37.5 26 30.5 27.5 30.5 33.5 Z M20 42.5 H28"))],
  "deploy-rocket": { draw: [part("rocket", P("M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z M15.5 22.5 L6 31 V40 L15.5 33 M32.5 22.5 L42 31 V40 L32.5 33"), dot(24, 20, 3), part("flame", P("M24 40 V43.5")))], motion: [{ verb: "light", glow: "flame", flicker: true, hold: 300, tone: "none", sfx: "none" }, { verb: "slide", part: "rocket", by: [0, -3], hold: 180, material: "whoosh", sfx: "jet", delay: 160 }] },
  zap: [part("bolt", P("M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z"))],
  flask: [part("all", P("M16 5.5 H32 M19.5 5.5 V17.5 L8.5 36.5 A4 4 0 0 0 12 42.5 H36 A4 4 0 0 0 39.5 36.5 L28.5 17.5 V5.5 M13 29 H35"))],
};
