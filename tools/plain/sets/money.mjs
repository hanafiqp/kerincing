// Shopping, payments, buildings, charts.
import { P, R, C, dot, part, mv, pair, cut, SIGN } from "../kit.mjs";

// ---- parcels: a cube from its corner ----
const LID = "M24 5 L41 14.5 L24 24 L7 14.5 Z", CUBE = "M7 14.5 L7 33.5 L24 43 L41 33.5 L41 14.5 M24 24 L24 43";
const small = { s: 0.86, x: -4, y: -3.7 };
const PARCEL = part("lid", P(mv(LID, small))) + P(mv(CUBE, small));

// ---- carts: with a sign the basket stays open at the top, the sign stands in it ----
const CART = "M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14";
const WHEELS = dot(18.5, 41, 2.8) + dot(34.5, 41, 2.8);
const cart = (sign, motion) => ({ draw: [part("cart", P(CART), WHEELS), part("mark", P(sign))], motion: [{ verb: "slide", part: "cart", by: [2, 0], hold: 60, sfx: "rattle" }, ...motion] });
const at = [27, 15];

// ---- money ----
// The kolibri ticket, card and receipt, so the family is one.
const TICKET = P("M4.5 19 V14.5 A4.5 4.5 0 0 1 9 10 H39 A4.5 4.5 0 0 1 43.5 14.5 V19 A5 5 0 0 0 43.5 29 V33.5 A4.5 4.5 0 0 1 39 38 H9 A4.5 4.5 0 0 1 4.5 33.5 V29 A5 5 0 0 0 4.5 19 Z");
const CARD = R(4, 7.5, 37, 27, 6) + P("M4 16.8 H41 M12 26 H17");
const card = (sign, motion) => ({ draw: [part("base", cut(CARD, SIGN[sign])), part("mark", SIGN[sign])], motion: [{ verb: "slide", part: "base", by: [0, -3], hold: 50, material: "zip", sfx: "touch" }, motion] });
const percent = (q, d, r) => P(`M${24 - q} ${24 + q} L${24 + q} ${24 - q}`) + dot(24 - d, 24 - d, r) + dot(24 + d, 24 + d, r);
const SEAL = (() => { const n = 8, q = 17.2, p = (k) => { const t = ((k + 0.5) / n) * 2 * Math.PI; return `${(24 + q * Math.sin(t)).toFixed(2)} ${(24 - q * Math.cos(t)).toFixed(2)}`; }; return `M${p(0)} ${Array.from({ length: n }, (_, k) => `A7.4 7.4 0 0 1 ${p(k + 1)}`).join(" ")} Z`; })();
const DOLLAR = "M34.5 16 C33 11.8 29 9.5 24 9.5 C17.5 9.5 13.5 12.4 13.5 16.7 C13.5 26.6 35 21.4 35 31.2 C35 35.8 30.5 38.5 24 38.5 C18.5 38.5 14.4 36 13 31.8 M24 4 L24 9.5 M24 38.5 L24 44";

// ---- charts and the office ----
const AXES = "M6 6 V37 A5 5 0 0 0 11 42 H42.5", TREND = "M5 35 L18 22 L26.5 30 L42.5 13.5 M31 13 H43 V25";
const DART = "M20 28 L32.5 15.5 M32.5 15.5 V9.8 L38.2 4.2 L39.4 8.6 L43.8 9.8 L38.2 15.5 Z";
const PAN = (x) => `M${x} 12.5 L${x - 6} 28 C${x - 6} 37.5 ${x + 6} 37.5 ${x + 6} 28 Z M${x - 6} 28 H${x + 6}`;

export default {
  box: { draw: [part("lid", P(LID)), P(CUBE)], motion: [{ verb: "open", part: "lid", hinge: [7, 14.5], angle: -9, material: "soft" }] },
  "package-check": { draw: [part("box", cut(PARCEL, SIGN.check)), part("mark", SIGN.check)], motion: [{ verb: "slide", part: "box", by: [-1.5, -1.5], hold: 20 }, { verb: "pop", part: "mark", scale: 1.3, tone: "none", sfx: "success", delay: 420 }] },
  "package-x": { draw: [part("box", cut(PARCEL, SIGN.x)), part("mark", SIGN.x)], motion: [{ verb: "ring", part: "mark", pivot: [36.75, 36.75], amp: 24, cycles: 2, tone: "none", sfx: "deny" }, { verb: "pop", part: "box", scale: 0.94, origin: "50% 100%", tone: "beat" }] },
  "package-search": { draw: [part("box", cut(PARCEL, SIGN.search, 8.4)), part("mark", SIGN.search)], motion: [{ verb: "press", part: "box", depth: -1.4, sfx: "touch" }, { verb: "slide", part: "mark", by: [-2, -2], hold: 160, sfx: "look", delay: 150 }] },

  "shopping-cart": [part("cart", P(`${CART} H12.3`), WHEELS)],
  "cart-add": cart("M27 8 V22 M20 15 H34", [{ verb: "pop", part: "mark", scale: 1.25, delay: 300 }]),
  "cart-check": cart("M20.5 15.5 L25.5 20.5 L34.5 10", [{ verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }]),
  "cart-x": cart("M22 10 L32 20 M32 10 L22 20", [{ verb: "ring", part: "mark", pivot: at, style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }]),
  "cart-minus": cart("M20 15 H34", [{ verb: "slide", part: "mark", by: [0, -5], hold: 90, sfx: "remove", delay: 150 }]),

  "shop-basket": { draw: [part("handle", P("M13 19 L20.5 6 M35 19 L27.5 6")), P("M4.5 19 H43.5 M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19 M19.5 27 V33.5 M28.5 27 V33.5")], motion: [{ verb: "open", part: "handle", hinge: [24, 19], mode: "fold", fold: 0.35, hold: 240, material: "hard" }] },
  "bag-check": { draw: [part("bag", cut(P("M10 14.5 H30 A3 3 0 0 1 33 17.2 L35 36.5 A4 4 0 0 1 31 41 H9 A4 4 0 0 1 5 36.5 L7 17.2 A3 3 0 0 1 10 14.5 Z") + P("M13.5 21.5 V12 A6.5 6.5 0 0 1 26.5 12 V21.5"), SIGN.check)), part("mark", SIGN.check)], motion: [{ verb: "ring", part: "bag", pivot: [20, 7], amp: 3, cycles: 1, tone: "none", sfx: "touch" }, { verb: "pop", part: "mark", scale: 1.3, sfx: "success", delay: 150 }] },

  "price-tag": { draw: [part("tag", P("M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z"), dot(16, 16, 2.6))], motion: [{ verb: "ring", part: "tag", pivot: [16, 16], style: "swing", amp: 12, cycles: 3, tone: "none", sfx: "rustle" }] },
  "discount-percent": [part("seal", P(SEAL), percent(5.6, 5.4, 2.6))],
  percent: [part("slash", P("M40 8 L8 40")), part("ringA", C(13, 13, 6.2)), part("ringB", C(35, 35, 6.2))],
  "ticket-percent": { draw: [part("base", TICKET), part("mark", percent(5.6, 5.4, 2.6))], motion: [{ verb: "ring", part: "base", pivot: [24, 24], amp: 6, cycles: 1, tone: "none", sfx: "snip" }, { verb: "ring", part: "mark", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 }] },
  "ticket-check": { draw: [part("base", TICKET), part("mark", P("M17 24.5 L22 29.5 L31.5 19"))], motion: [{ verb: "ring", part: "base", pivot: [24, 24], amp: 6, cycles: 1, tone: "none", sfx: "touch" }, { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }] },
  "dollar-sign": [part("sign", P(DOLLAR))],
  "euro-sign": [part("sign", P("M39 12.2 A17.3 17.3 0 1 0 39 35.8 M5 20 H26 M5 28 H24"))],
  banknote: { draw: [part("note", R(4, 11, 40, 26, 5), C(24, 24, 5.6), dot(12.2, 24), dot(35.8, 24))], motion: [{ verb: "ring", part: "note", pivot: [5, 24], style: "swing", amp: 7, cycles: 3, tone: "none", sfx: "rustle" }] },
  invoice: { draw: [P("M9 42 V10 A5 5 0 0 1 14 5 H34 A5 5 0 0 1 39 10 V42 L34 38.5 L29 42 L24 38.5 L19 42 L14 38.5 Z"), part("stamp", P(mv(DOLLAR, { s: 0.56, y: -2.5 })))], motion: [{ verb: "press", part: "stamp", depth: 2, material: "stapler" }] },
  "credit-card-check": card("check", { verb: "pop", part: "mark", scale: 1.3, sfx: "success", delay: 150 }),
  "credit-card-x": card("x", { verb: "ring", part: "mark", pivot: [36.75, 36.75], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }),
  "credit-card-plus": card("plus", { verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150 }),
  "hand-coin": { draw: [part("gift", C(29.5, 13, 8.8), P("M29.5 10.5 V15.5")), part("hand", P("M5.5 27.5 H13 C16.5 27.5 18.5 29.8 22 29.8 H26.5 A3.1 3.1 0 0 1 26.5 36 H21"), P("M29.5 34.6 L37.8 29.6 C41.8 27.4 44.8 31.6 41.5 34.6 L33 40.8 C31.2 42.2 29.6 42.6 27.5 42.6 H5.5"))], motion: [{ verb: "slide", part: "gift", by: [0, 4], hold: 50, sfx: "coin" }, { verb: "slide", part: "hand", by: [0, 1.4], hold: 50, sfx: "none", delay: 90 }] },
  "gift-card": { draw: [part("card", R(4.5, 16, 39, 26, 6), P("M18 16 V42 M28.5 33 H35 M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"))], motion: [{ verb: "slide", part: "card", by: [0, -2.4], hold: 400, material: "drawer" }] },
  "receipt-refund": [part("base", P("M8 6 V42 L13.3 38.5 L18.7 42 L24 38.5 L29.3 42 L34.7 38.5 L40 42 V6 L34.7 9.5 L29.3 6 L24 9.5 L18.7 6 L13.3 9.5 Z")), part("mark", P("M17 20 H26 A5 5 0 0 1 26 30 H19 M21.5 15.5 L17 20 L21.5 24.5"))],

  // ---- buildings: a ground line, 38 wide ----
  bank: { draw: [part("roof", P("M5.5 17.5 L24 6 L42.5 17.5 Z")), P("M10.5 24 V34 M19.5 24 V34 M28.5 24 V34 M37.5 24 V34 M6 41.5 H42")], motion: [{ verb: "slide", part: "roof", by: [0, -2], hold: 160, material: "hard", sfx: "coin" }] },
  "shop-front": { draw: [part("awning", P("M10 6 H38 L43 17 A6.3 6.3 0 0 1 30.4 17 A6.4 6.4 0 0 1 17.6 17 A6.3 6.3 0 0 1 5 17 Z")), P("M9 24 V38 A4 4 0 0 0 13 42 H35 A4 4 0 0 0 39 38 V24 M19 42 V32 H29 V42")], motion: [{ verb: "ring", part: "awning", pivot: [24, 6], style: "swing", amp: 4, cycles: 3, tone: "bell", pitch: 1568 }] },
  "office-tower": { draw: [P("M10 42 V10 A4 4 0 0 1 14 6 H34 A4 4 0 0 1 38 10 V42 M5 42 H43 M20 42 V34 H28 V42"), part("floor1", dot(19, 24.5), dot(29, 24.5)), part("floor2", dot(19, 15), dot(29, 15))], motion: [{ verb: "light", glow: "floor1", hold: 300, tone: "none", sfx: "typing" }, { verb: "light", glow: "floor2", hold: 300, tone: "none", sfx: "none", delay: 260 }] },
  hospital: [P("M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42 M4 42 H44 M20 42 V34 H28 V42"), part("cross", P("M24 13.5 V26.5 M17.5 20 H30.5"))],
  factory: { draw: [P("M5 38 V18.5 L17.5 26 V18.5 L30 26 V7 H42 V38 A3.5 3.5 0 0 1 38.5 41.5 H8.5 A3.5 3.5 0 0 1 5 38 Z"), part("windows", dot(14.5, 33.5), dot(23.5, 33.5), dot(32.5, 33.5))], motion: [{ verb: "light", glow: "windows", hold: 420, tone: "none", sfx: "engine" }] },
  warehouse: { draw: [P("M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5 M13.5 41.5 V24.5 H34.5 V41.5"), part("top", P("M13.5 33 H34.5"))], motion: [{ verb: "slide", part: "top", by: [0, -5], hold: 160, sfx: "shutter" }] },
  school: { draw: [part("flag", P("M24 14 V4.5 L31 7 L24 9.5")), P("M13 42 V22.5 L24 14 L35 22.5 V42 M13 27 H5 V42 H43 V27 H35 M24 42 V34"), dot(24, 24.5)], motion: [{ verb: "ring", part: "flag", pivot: [24, 14], style: "swing", amp: 10, cycles: 3, tone: "bell", pitch: 988 }] },
  church: { draw: [part("cross", P("M24 4 V16 M19 8.8 H29")), P("M10 42 V27 L24 16 L38 27 V42 M5 42 H43 M19.5 42 V35.5 A4.5 4.5 0 0 1 28.5 35.5 V42")], motion: [{ verb: "ring", part: "cross", pivot: [24, 16], amp: 6, cycles: 2, tone: "none", sfx: "tram-bell" }] },
  mosque: { draw: [part("dome", P("M12.5 42 V30.5 C12.5 24 16.5 21 20.5 19.8 C22.3 19.2 23.4 18.2 24 16.8 C24.6 18.2 25.7 19.2 27.5 19.8 C31.5 21 35.5 24 35.5 30.5 V42")), part("moon", P("M24.3 3.9 A4 4 0 1 0 28 8.6")), P("M4.5 42 V22 M43.5 42 V22 M4.5 42 H43.5 M24 42 V34.5")], motion: [{ verb: "pop", part: "moon", scale: 1.2, sfx: "reed" }, { verb: "pop", part: "dome", scale: 1.05, origin: "50% 100%", tone: "none", sfx: "none", delay: 90 }] },

  // ---- charts: axes on the left and below ----
  "line-chart": { draw: [P(AXES), part("line", P("M14.5 30 L22 21 L29 26.5 L41 12"))], motion: [{ verb: "open", part: "line", hinge: [24, 32], mode: "fold", fold: 0.45, hold: 160, sfx: "write", sfxAt: 300 }] },
  "area-chart": { draw: [P(AXES), part("area", P("M14.5 34 V25 L23 15.5 L31 22 L41.5 10.5 V34 Z"))], motion: [{ verb: "open", part: "area", hinge: [24, 34], mode: "fold", fold: 0.5, hold: 160, sfx: "write", sfxAt: 300 }] },
  "pie-chart": { draw: [P("M20.5 8.5 A17 17 0 1 0 39.5 27.5 H20.5 Z"), part("slice", P("M28 5.5 A15 15 0 0 1 43 20.5 H28 Z"))], motion: [{ verb: "slide", part: "slice", by: [1.5, -1.5], hold: 420, material: "switch" }] },
  "chart-up": [part("bar1", P("M10 42 V33")), part("bar2", P("M24 42 V28")), part("bar3", P("M38 42 V24")), part("arrow", P("M8 19 L38.5 7.5 M29.1 4.2 L38.5 7.5 L33.6 16.2"))],
  "chart-down": [part("bar1", P("M10 42 V19")), part("bar2", P("M24 42 V26.5")), part("bar3", P("M38 42 V33")), part("arrow", P("M8 6 L38.5 17.5 M29.1 20.8 L38.5 17.5 L33.6 8.8"))],
  "trending-up": { draw: [part("line", P(TREND))], motion: [{ verb: "slide", part: "line", by: [2, -2], hold: 260, material: "whoosh", sfx: "rise" }] },
  "trending-down": { draw: [part("line", P("M5 13 L18 26 L26.5 18 L42.5 34.5 M31 35 H43 V23"))], motion: [{ verb: "slide", part: "line", by: [2, 2], hold: 260, material: "whoosh", sfx: "fall" }] },
  "activity-pulse": [part("pulse", P("M4 25 H12 L18.5 8.5 L29 40.5 L35.5 25 H44"))],
  gauge: { draw: [P("M8.5 38 A18.5 18.5 0 1 1 39.5 38"), part("needle", P("M24 28 L32.5 18.5"), dot(24, 28, 3.4))], motion: [{ verb: "open", part: "needle", hinge: [24, 28], angle: -84, hold: 160, sfx: "level" }] },
  "target-arrow": { draw: [part("target", cut(C(20, 28, 15.8) + C(20, 28, 7.2), DART, 6)), part("arrow", P(DART))], motion: [{ verb: "slide", part: "arrow", by: [2, -2], hold: 90, sfx: "knock" }] },

  // ---- the office ----
  briefcase: [part("case", R(4.5, 14, 39, 27, 5), P("M16.5 14 V10 A4 4 0 0 1 20.5 6 H27.5 A4 4 0 0 1 31.5 10 V14 M4.5 26 H43.5 M24 23 V29"))],
  kanban: [part("cols", R(5, 6, 38, 36, 5), P("M15 15 V33")), part("cards", P("M24 15 V22")), part("done", P("M33 15 V28"))],
  table: { draw: [R(5, 7, 38, 34, 5), P("M18 18 V41"), part("r1", P("M5 18 H43")), part("r2", P("M5 29.5 H43"))], motion: [{ verb: "light", glow: "r1", hold: 260, tone: "none", sfx: "beep" }, { verb: "light", glow: "r2", hold: 260, tone: "none", sfx: "none", delay: 220 }] },
  calculator: { draw: [R(8.5, 5, 31, 38, 5), part("screen", P("M17 14 H31")), dot(16.8, 24.5), dot(24, 24.5), dot(16.8, 34), dot(24, 34), part("eq", P("M31.2 24.5 V34"))], motion: [{ verb: "press", part: "eq", depth: 2, sfx: "beep" }, { verb: "light", glow: "screen", hold: 260, tone: "none", sfx: "none", delay: 90 }] },
  "scales-justice": { draw: [P("M24 5.5 V42 M15 42 H33"), part("beam", P("M10.5 12.5 H37.5"), part("pans", P(PAN(10.5)), P(PAN(37.5))))], motion: [{ verb: "ring", part: "beam", pivot: [24, 12.5], amp: 5, cycles: 2, tone: "none", sfx: "clink" }] },
  "safe-box": { draw: [R(5, 5.5, 38, 33, 5), P("M13 38.5 V43 M35 38.5 V43"), part("dial", C(24, 22, 5.2), P("M20.3 18.3 L16.6 14.6 M27.7 18.3 L31.4 14.6 M20.3 25.7 L16.6 29.4 M27.7 25.7 L31.4 29.4"))], motion: [{ verb: "spin", part: "dial", pivot: [24, 22], style: "tick", step: 45, steps: 3 }] },
  "cash-register": { draw: [P("M10 30 L12.6 17.8 A4 4 0 0 1 16.5 14.5 H31.5 A4 4 0 0 1 35.4 17.8 L38 30 M20.5 14.5 V7.5 A2.5 2.5 0 0 1 23 5 H33.5 A2.5 2.5 0 0 1 36 7.5 V15.5"), part("key", dot(17.5, 22.3), dot(24, 22.3), dot(30.5, 22.3)), part("drawer", R(5, 30, 38, 12, 4), P("M21 36 H27"))], motion: [{ verb: "press", part: "key", depth: 1.5, sfx: "coin", ding: 1568 }, { verb: "slide", part: "drawer", by: [0, 2], hold: 420, delay: 120, material: "drawer" }] },
  "qr-code": { draw: [part("f1", R(6, 6, 14, 14, 3)), part("f2", R(28, 6, 14, 14, 3)), part("f3", R(6, 28, 14, 14, 3)), part("bits", P("M28 28 H34.5 M42 28 V35 H35 M28 35.5 V42 H34.5 M42 41.9 V42"))], motion: [{ verb: "light", glow: "f1", hold: 300, tone: "none", sfx: "beep" }, { verb: "light", glow: "f2", hold: 300, tone: "none", sfx: "none", delay: 120 }, { verb: "light", glow: "f3", hold: 300, tone: "none", sfx: "none", delay: 240 }] },
  barcode: { draw: [P("M5 9 V39 M23.9 9 V39 M43 9 V39"), part("flash", R(13, 9, 3.2, 30, 0.5), R(31.7, 9, 3.2, 30, 0.5))], motion: [{ verb: "light", glow: "flash", hold: 260, tone: "none", sfx: "beep" }] },
};
