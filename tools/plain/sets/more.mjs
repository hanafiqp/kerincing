// Things whose own line drawing has too much in it to read in bold: drawn again with less.
import { P, R, C, cut, dot, fit, full, pair, part } from "../kit.mjs";
import { MARKS } from "../marks.mjs";
import { word } from "./types.mjs";
const r = (v) => +v.toFixed(2);
const CASE = P("M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z M44.5 21 V27");
const FRAME = P("M5.5 15 V10.5 A5 5 0 0 1 10.5 5.5 H15 M33 5.5 H37.5 A5 5 0 0 1 42.5 10.5 V15 M42.5 33 V37.5 A5 5 0 0 1 37.5 42.5 H33 M15 42.5 H10.5 A5 5 0 0 1 5.5 37.5 V33");
const BARS = part("bar1", P("M7 24 V39.5")) + part("bar2", P("M17 7 V39.5")) + part("bar3", P("M27 15.5 V39.5"));
const BOOK = P("M40 35.5 V4.5 H13 A5 5 0 0 0 8 9.5 V39.5"), PAGES = part("pages", P("M40 35.5 H12 A4 4 0 0 0 12 43.5 H40"));
/** The gear of the corner signs, with its middle at x, y. */
const gear = (x, y, size) => fit(MARKS.gear, { s: size, x: x - 24 - 12.5 * size, y: y - 24 - 12.5 * size });
const PORTHOLES = (() => { // the edge of a stamp
  const side = (x, y, u, v) => [0, 1, 2].map((i) => { const at = (t) => `${r(x + u * t)} ${r(y + v * t)}`, m = 8 + i * 10; return `L${at(m - 3)} A3 3 0 0 0 ${at(m + 3)}`; }).join(" ");
  return P(`M6 6 ${side(6, 6, 1, 0)} L42 6 ${side(42, 6, 0, 1)} L42 42 ${side(42, 42, -1, 0)} L6 42 ${side(6, 42, 0, -1)} Z`);
})();
const TWO = P("M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z M30 30.5 L33 33.5 L38.5 27.5");
const CLOCK = C(34.5, 34.5, 9) + part("hand", P("M34.5 30.2 V34.9 L37.6 37"));
const BAG = R(25, 27.5, 18.5, 15, 4) + P("M30.5 27.5 V21 H38 V27.5");
const ROBOT = R(26.5, 31, 17, 12.5, 3.5) + P("M35 25 V31") + dot(31.8, 37.2, 1.9) + dot(38.2, 37.2, 1.9);
export default {
  // devices and data
  "battery-high": [part("case", CASE), part("level", P("M13.2 21 V27 M21.7 21 V27 M30.2 21 V27"))], "battery-medium": [part("case", CASE), part("level", P("M13.2 21 V27 M21.7 21 V27"))],
  "chart-search": [pair(BARS, "search", { mark: "glass" })], "chart-settings": [pair(BARS, MARKS.gear, { mark: "gear" })], "kpi-target": [pair(BARS, C(35, 35, 8.5) + dot(35, 35, 2.6), { mark: "target" })],
  motherboard: [R(5, 5, 38, 38, 5), part("p1", R(13.5, 13.5, 11, 11, 2)), part("p2", P("M34 13.5 V24.5")), part("p3", P("M13.5 34 H34"))],
  gpu: { draw: [R(4.5, 8, 39, 26, 5), P("M11 41.5 H27"), part("fanA", C(15, 21, 5.8), P("M15 15.2 V21")), part("fanB", C(33, 21, 5.8), P("M33 26.8 V21"))], motion: [{ verb: "spin", part: "fanA", pivot: [15, 21], turns: 2, duration: 900 }, { verb: "spin", part: "fanB", pivot: [33, 21], turns: 2, duration: 900, tone: "none" }] },
  "server-rack": [part("rack", R(8, 4.5, 32, 34, 5), P("M8 15.8 H40 M8 27.2 H40")), part("feet", P("M15 38.5 V43.5 M33 38.5 V43.5"))],
  "server-stack": [1, 2, 3].map((n) => part(`unit${n}`, R(5, 14.5 * n - 10, 38, 10, 4), part(`led${n}`, dot(35, 14.5 * n - 5, 2.1)))), "data-center": [part("all", R(5, 5, 15, 38, 4), dot(12.5, 14.5), dot(12.5, 24), P("M12.5 33 V33.1"), part("tower", R(28, 5, 15, 38, 4), dot(35.5, 14.5), dot(35.5, 24), P("M35.5 33 V33.1")))],
  "virtual-machine": [part("screen", R(4.5, 6, 39, 28, 5), P("M24 34 V42 M15.5 42 H32.5")), part("inner", R(15, 14.5, 18, 11, 3))],
  "ethernet-port": [R(5, 5, 38, 38, 5), P("M14 35 V24 H19 V19.5 H29 V24 H34 V35 Z"), part("ledL", dot(13, 13)), part("ledR", dot(35, 13))],
  "data-warehouse": [part("roof", P("M5 43 V18 L24 5.5 L43 18 V43")), part("shelves", P("M14.5 26 H33.5 M14.5 34.5 H33.5 M14.5 43 H33.5"))],
  dns: [part("globe", P("M9 19.5 A15 15 0 0 1 39 19.5 M17 19.5 C17 13 20 7.5 24 4.5 C28 7.5 31 13 31 19.5")), part("plate", P(word("dns")))],
  "sim-card": [part("all", part("card", P("M13 4.5 H27 L39.5 17 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z")), part("chip", R(16, 22, 15.5, 13, 2.5), P("M23.75 22 V35")))],
  "remote-control": [part("remote", R(13, 4.5, 22, 39, 6), part("power", dot(24, 14, 3.2)), P("M21 24.5 H27 M21 33 H27"))],
  // files and paper
  "clipboard-copy": [part("all", part("board", P("M11 14 H10 A5 5 0 0 0 5 19 V38.5 A5 5 0 0 0 10 43.5 H27 A5 5 0 0 0 32 38.5 V19 A5 5 0 0 0 27 14 H26")), part("clip", R(11, 9.5, 15, 9, 3)), P("M33 4.5 H38 A5 5 0 0 1 43 9.5 V32"))],
  "contacts-book": [part("inside", P("M4.5 15 H9 M4.5 33 H9")), part("cover", R(9, 4.5, 33, 39, 5), C(25.5, 18, 4.6), P("M17 34 C17.8 29.6 21 27.8 25.5 27.8 S33.2 29.6 34 34"))],
  draft: { draw: [pair(P("M13 4.5 H11.5 A5 5 0 0 0 6.5 9.5 V11 M6.5 18.5 V27 M6.5 34.5 V36 A5 5 0 0 0 11.5 41 H13 M20 4.5 H25 L36.5 16 V21 M24.5 5 V16.5 H36"), P("M39.2 24 L44 28.8 L30.5 42.3 L24.7 43.5 L25.8 37.4 Z"), { mark: "pencil" })], motion: [{ verb: "ring", part: "pencil", pivot: [24.7, 43.5], amp: 9, cycles: 2, tone: "none" }] },
  "image-file": [P("M13 4.5 H28 L39.5 16 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z M8.5 37 L18 27 L24 33 L29 28 L39 38"), part("sun", dot(18, 16, 3.2))],
  "pdf-file": { draw: [part("sheet", P("M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"), P("M28 4.5 V15 H38.5")), part("label", P(word("pdf")))], say: { shut: [0], line: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] } },
  "contract-signature": [R(7, 4.5, 34, 39, 5), P("M15 13.5 H33 M15 21.5 H33 M14 35.5 C16 29.5 19.5 28 19 31.5 C18.5 35 20 36.5 23.5 32"), part("seal", dot(32, 33, 3.6))],
  "time-card": { draw: [part("machine", R(5, 4.5, 38, 23, 5), P("M24 10.5 V16.5 H29.5")), part("card", P("M13.5 27.5 V43.5 H34.5 V27.5 M21 35.5 H27"))], say: { line: [2, 3] } },
  "sticky-notes": [part("back", P("M32 5 H10 A5 5 0 0 0 5 10 V32")), part("note", P("M18 13.5 H38 A5 5 0 0 1 43 18.5 V31.5 L31.5 43 H18 A5 5 0 0 1 13 38 V18.5 A5 5 0 0 1 18 13.5 Z M43 31.5 H35.5 A4 4 0 0 0 31.5 35.5 V43"))],
  "index-cards": [part("back", P("M10.5 7.5 H37.5")), part("card", R(5, 15.5, 38, 27, 5), P("M5 25 H43 M13 33.5 H26"))],
  agenda: [part("cover", R(7, 4.5, 34, 39, 5), P("M15 14.5 H23.5 M15 23 H23.5")), part("strap", P("M32 4.5 V43.5"))], newsletter: [P("M5 21 V38 A5 5 0 0 0 10 43 H38 A5 5 0 0 0 43 38 V21 L24 34 Z"), part("sheet", P("M12.5 18 V9.5 A5 5 0 0 1 17.5 4.5 H30.5 A5 5 0 0 1 35.5 9.5 V18 M20 13 H28 M20 21 H28"))],
  guidebook: [PAGES, part("cover", BOOK, P("M24.5 27.5 C20.3 23.2 18.3 20.4 18.3 17.4 A6.2 6.2 0 0 1 30.7 17.4 C30.7 20.4 28.7 23.2 24.5 27.5 Z"))], phrasebook: [PAGES, part("cover", BOOK, P("M17 12 H32 V22 H26 L21 27 V22 H17 Z"))],
  "photo-album": [part("all", part("album", R(9, 4.5, 34, 39, 5), P("M16.5 32.5 L23.5 23.5 L28 28.5 L31 25.5 L36 32.5 Z"), dot(33, 15, 2.8)), part("rings", P("M4.5 15 H9 M4.5 33 H9")))],
  "postage-stamp": [part("all", part("edge", PORTHOLES), part("face", R(17, 17, 14, 14, 3)))], "split-bill": [part("left", P("M19 5 H6 V42 L12.5 37.5 L19 42 Z M12.5 14 V26")), part("right", P("M42 5 H29 V42 L35.5 37.5 L42 42 Z M35.5 14 V26"))],
  "valet-ticket": [part("ticket", part("top", P("M8 28 V9.5 A5 5 0 0 1 13 4.5 H35 A5 5 0 0 1 40 9.5 V28 M15 22 V17.5 L18 12 H30 L33 17.5 V22 Z")), part("stub", P("M8 34.5 V38.5 A5 5 0 0 0 13 43.5 H35 A5 5 0 0 0 40 38.5 V34.5 M19 34.5 H29")))],
  "menu-card": [part("cover", R(8, 4.5, 32, 39, 5), P("M15.5 13 V17 A4 4 0 0 0 23.5 17 V13 M19.5 21 V35 M31.5 35 V13 C28 15.5 27.5 20 28 25 H31.5"))],
  // screens and people
  "user-shield": [pair(part("head", C(20, 12.5, 8)) + part("body", P("M4.5 41.5 C5.2 32.5 11 28 20 28 S34.8 32.5 35.5 41.5")), P("M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z"))],
  "gears-pair": { draw: [part("big", gear(18, 18, 1.5)), part("small", gear(35.5, 35.5, 0.9))], motion: [{ verb: "spin", part: "big", pivot: [18, 18], turns: 0.5, duration: 700 }, { verb: "spin", part: "small", pivot: [35.5, 35.5], turns: -1, duration: 700, tone: "none" }] },
  "two-factor": [cut(part("phone", R(5, 4.5, 25, 39, 5), P("M14.5 36 H18")), TWO), part("shield", TWO)], "smart-lock": [part("pad", R(9, 4.5, 23, 39, 5), part("padGlow", dot(16.7, 13.5), dot(24.3, 13.5), dot(16.7, 21), dot(24.3, 21))), part("lever", P("M20.5 33.5 H42"))],
  "session-timeout": { draw: [cut(part("window", R(4.5, 4.5, 36, 33, 5), P("M4.5 14.5 H40.5")), CLOCK), part("clock", CLOCK)], motion: [{ verb: "spin", part: "hand", pivot: [34.5, 34.9], turns: 1, duration: 700 }, { verb: "pop", part: "clock", scale: 1.15, tone: "none", delay: 500 }] },
  "scan-barcode": [part("frame", FRAME), part("inside", P("M15.5 16 V32 M24 16 V32 M32.5 16 V32"))], "video-call": [part("caller", R(4, 9, 29, 30, 5), C(18.5, 20, 4), P("M11.5 32 C12.3 29 15 28 18.5 28 S24.7 29 25.5 32")), P("M33 21 L43.5 14.5 V33.5 L33 27")],
  "day-plan": [part("page", R(6, 4.5, 36, 39, 5), P("M15 36 H33")), part("sun", dot(24, 20, 3.6), P(Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${r(24 + 9 * Math.cos(a))} ${r(20 + 9 * Math.sin(a))} L${r(24 + 9.3 * Math.cos(a))} ${r(20 + 9.3 * Math.sin(a))}`; }).join(" ")))],
  "date-picker": [R(5, 5.5, 38, 38, 5), P("M5 21 H43"), part("prev", P("M16 9.7 L12.5 13.2 L16 16.7")), part("next", P("M32 9.7 L35.5 13.2 L32 16.7")), part("pick", full("M20.5 28.5 H27.5 V35.5 H20.5 Z"))],
  "number-stepper": [R(4.5, 8, 39, 32, 5), P("M27.5 8 V40 M27.5 24 H43.5 M32.5 32 H38.5"), part("plus", P("M32.5 16 H38.5 M35.5 13 V19")), part("digit", P("M13 19 L17.5 15.5 V32.5"))],
  captcha: { draw: [cut(part("box", R(5, 4.5, 30, 30, 5), part("check", P("M13 19 L18 24 L27 13.5"))), ROBOT), part("robot", ROBOT)], motion: [{ verb: "pop", part: "check", scale: 1.2 }, { verb: "ring", part: "robot", pivot: [35, 43], amp: 8, cycles: 2, tone: "none", delay: 150 }] },
  "cursor-loading": { draw: [part("pointer", P("M5 5 L32.5 14.5 L20.5 20.5 L14.5 32.5 Z")), part("ring", P("M34.5 26.5 A8 8 0 1 1 26.5 34.5"))], motion: [{ verb: "spin", part: "ring", pivot: [34.5, 34.5], turns: 2, duration: 900 }] },
  "link-plus": [pair(part("link1", P("M17.5 10 H13 A8.5 8.5 0 0 0 13 27 H17.5")) + part("link2", P("M29 10 H34 A8.5 8.5 0 0 1 34 27 H29")) + P("M16.5 18.5 H30.5"), "plus", { mark: "badge" })],
  "bug-check": [pair(part("beetle", P("M12.5 19 A8.5 8.5 0 0 1 29.5 19 V29 A8.5 8.5 0 0 1 12.5 29 Z"), part("legs", P("M12.5 24 H4.5 M29.5 24 H37.5 M14 14.5 L7 8.5 M28 14.5 L35 8.5 M14 33.5 L7 39.5"))), "check")],
  "package-plus": [pair(part("box", P("M22 4.5 L38 13 V31 L22 39.5 L6 31 V13 Z"), part("lid", P("M6 13 L22 21.5 L38 13 M22 21.5 V39.5"))), "plus")],
  // shops and buildings
  "card-terminal": [R(10, 4.5, 28, 30, 5), dot(17.5, 24.5), dot(24, 24.5), dot(30.5, 24.5), part("ok", P("M18 14 H30")), part("card", P("M16.5 34.5 V43.5 H31.5 V34.5"))],
  "vending-machine": [R(7, 4.5, 34, 39, 5), P("M28 4.5 V33 M7 33 H41"), part("button", dot(34.5, 16)), part("can", P("M17.5 14 V23.5"))], supermarket: [part("body", P("M8.5 18 V43 H39.5 V18 M16 26.5 H32 L30 35 H18 Z")), part("top", P("M9 5 H39 L43.5 18 H4.5 Z"))],
  skyscraper: [part("body", P("M13 43.5 V17 A4 4 0 0 1 17 13 H31 A4 4 0 0 1 35 17 V43.5 M5 43.5 H43 M21 22 H27 M21 31 H27")), part("top", P("M24 4.5 V13"))], apartment: [R(8, 4.5, 32, 39, 4), P("M20 43.5 V35 H28 V43.5"), part("w1", dot(17.5, 14.5, 2.8)), part("w2", dot(30.5, 14.5, 2.8)), part("w3", dot(17.5, 25, 2.8)), part("w4", dot(30.5, 25, 2.8))],
  escalator: [part("body", P("M4.5 42 H13.5 V33.5 H22 V25 H30.5 V16.5 H43.5")), part("top", P("M4.5 28 L24 8.5 H38"))], container: [P("M10 15 L24 5 L38 15"), R(4.5, 15, 39, 27, 4), part("door", P("M14 23 V34 M24 23 V34 M34 23 V34"))],
  "gate-sign": [part("sign", P("M13 4 V11 M35 4 V11"), R(5, 11, 38, 29, 5), part("arrow", P("M15 25.5 H33 M26 18.5 L33 25.5 L26 32.5")))], "passport-control": [R(4.5, 17, 9, 26, 3), R(34.5, 17, 9, 26, 3), part("flapL", P("M13.5 29 H20")), part("flapR", P("M34.5 29 H28")), part("go", P("M18 9.5 L22.5 14 L31 5"))],
  "fitting-room": [P("M4.5 5.5 H43.5"), part("curtainL", P("M8 5.5 H20.5 C20 17 17.5 25 13.5 31 V42.5 H8 Z")), part("curtainR", P("M40 5.5 H27.5 C28 17 30.5 25 34.5 31 V42.5 H40 Z"))],
  // rooms and kitchen
  "filing-cabinet": [part("cabinet", R(8, 4.5, 32, 39, 5), P("M8 24 H40")), part("drawer", P("M20 14.3 H28")), part("low", P("M20 33.7 H28"))], bookshelf: [R(5, 5, 38, 38, 4), P("M5 24 H43 M13.5 14 V24 M34.5 33 V43 M27 33 V43"), part("book", P("M21 14 V24 M28.5 24 L33.5 14.5"))],
  "room-safe": [R(4.5, 6, 39, 33, 5), P("M12 39 V43.5 M36 39 V43.5"), part("door", P("M13 17.5 V27.5"), part("dial", C(28, 22.5, 6.6), P("M28 15.9 V22.5")))], wardrobe: [R(8, 4.5, 32, 35, 5), P("M24 4.5 V39.5 M13 39.5 V43.5 M35 39.5 V43.5"), part("doorL", P("M16.5 18.5 V25.5")), part("doorR", P("M31.5 18.5 V25.5"))],
  window: [R(7, 4.5, 34, 39, 4), P("M24 4.5 V24"), part("lowerSash", P("M7 24 H41 M24 24 V43.5"))], oven: [R(6, 4.5, 36, 39, 5), P("M6 17.5 H42"), dot(33.5, 11), part("knob", dot(14.5, 11)), part("heat", R(14.5, 25.5, 19, 10, 3))],
  microwave: [R(4, 9, 40, 30, 5), P("M31.5 9 V39"), part("screen", P("M11 24 C13.2 19.5 15.8 19.5 17.8 24 S22.3 28.5 24.5 24")), part("button", dot(37.8, 18.5)), dot(37.8, 27)], toaster: [R(4.5, 20, 33, 22, 6), part("toast", P("M12 20 V11.5 A5 5 0 0 1 17 6.5 H25 A5 5 0 0 1 30 11.5 V20")), part("lever", P("M43.5 26 V32"))],
  blender: [P("M11.5 4.5 H36.5 L33 27.5 H15 Z M15 27.5 L11.5 43.5 H36.5 L33 27.5"), part("blades", P("M20.5 13.5 L27.5 19.5 M27.5 13.5 L20.5 19.5")), part("button", dot(24, 35.8, 2.6))], "dining-table": [P("M14 12.5 H34 M24 12.5 V41 M19.5 41 H28.5"), part("chairL", P("M5 8 V41 M5 27 H12.5 V41")), part("chairR", P("M43 8 V41 M43 27 H35.5 V41"))],
  "bunk-bed": [P("M5 5 V43 M43 5 V43 M5 20 H43 M5 37 H43 M12.8 29 H20"), part("flap", P("M12.8 12 H20"))], crib: [P("M6 14 V43.5 M42 14 V43.5 M6 20 H42 M6 37 H42 M15 20 V37 M24 20 V37 M33 20 V37"), part("mobile", P("M24 4.5 V8"), dot(24, 11, 2.8))],
  "espresso-machine": [R(6, 4.5, 36, 12, 4), P("M36 16.5 V43.5 M6 43.5 H42"), part("head", P("M18.5 16.5 V21")), part("button", dot(34.5, 10.5, 2.1)), part("coffee", P("M11.5 28 H25.5 V30.5 A5 5 0 0 1 20.5 35.5 H16.5 A5 5 0 0 1 11.5 30.5 Z"))],
  "housekeeping-cart": { draw: [part("cart", P("M4.5 6 H10.5 V34 H42.5 V14 H10.5 M10.5 24 H42.5"), part("wheelB", C(18, 41, 2.9)), part("wheelF", C(35, 41, 2.9)))], motion: [{ verb: "slide", part: "cart", by: [3, 0], hold: 60 }] },
  teapot: [part("pot", P("M13 19 H33 C36.5 22.5 38 28 36.5 34 A8 8 0 0 1 29 40.5 H17 A8 8 0 0 1 9.5 34 C8 28 9.5 22.5 13 19 Z M37.3 30 C42 29 39.5 20.5 44 18.5 M9 33.5 C2.8 33 2.8 23.5 10.3 23"), dot(23, 11.5, 3))],
  "soda-can": [P("M14.5 11 H33.5 L37 17 V36.5 L33.5 43 H14.5 L11 36.5 V17 Z M11 17 H37"), P("M18 28.5 C20.5 24.5 22.5 25 24 28.5 S27.8 32.5 30 28.5"), part("tab", P("M22 11 L28 4.5"))],
  // travel and things
  "vinyl-record": { draw: [part("disc", C(24, 24, 19.5), C(24, 24, 5), P("M24 12.5 A11.5 11.5 0 0 1 35.5 24"))], motion: [{ verb: "spin", part: "disc", pivot: [24, 24], turns: 1, duration: 900 }] },
  "laundry-bag": [part("bag", P("M17 14 C9 19 5.5 27 6.5 36 A7.5 7.5 0 0 0 14 43.5 H34 A7.5 7.5 0 0 0 41.5 36 C42.5 27 39 19 31 14 M17 14 L14 4.5 H34 L31 14 M16 30 C18.7 26.5 21.3 26.5 24 30 S29.3 33.5 32 30"), part("toggle", P("M15 14 H33")))],
  "robe-hook": [P("M15 4.5 H33 M24 4.5 V12.5"), part("robe", P("M24 12.5 L33.5 17 L39 43.5 H9 L14.5 17 Z M17.5 15.5 L24 26 L30.5 15.5 M24 26 V43.5"))], "life-vest": [part("vest", P("M8.5 5 H16.5 V12.5 L24 20 L31.5 12.5 V5 H39.5 V17 L42.5 22 V43 H5.5 V22 L8.5 17 Z M24 20 V43"), part("tab", P("M5.5 32 H42.5")))],
  "treasure-chest": [part("box", P("M5 21 H43 V41.5 H5 Z")), part("lid", P("M5 21 V16.5 A10 10 0 0 1 15 6.5 H33 A10 10 0 0 1 43 16.5 V21 Z")), part("gold", P("M24 21 V30"))], "luggage-set": [cut(part("big", R(4.5, 12, 26, 28, 5), P("M11.5 12 V4.5 H23.5 V12")), BAG), part("small", BAG)],
  "fax-machine": { draw: [R(4.5, 20, 39, 22, 5), P("M13 31 H24"), part("key", dot(35, 31, 2.8)), part("page", P("M13 20 V5 H35 V20 M20.5 12.5 H27.5"))], say: { line: [3] } }, "pill-pack": [part("all", part("pack", R(7, 4.5, 34, 39, 5), P("M15.5 14 H19 M29 14 H32.5 M15.5 24 H19 M29 24 H32.5 M15.5 34 H19 M29 34 H32.5")))],
  zipper: [part("teeth", P("M14 5.5 H21.8 M14 13.5 H21.8 M14 21.5 H21.8 M26.2 9.5 H34 M26.2 17.5 H34 M26.2 25.5 H34")), part("pull", P("M24 28 V32"), R(17, 32, 14, 11.5, 4))], accordion: [part("left", R(4.5, 8, 10, 32, 3)), part("right", R(33.5, 8, 10, 32, 3)), part("bellows", P("M14.5 11.5 L19.2 15.5 L24 11.5 L28.8 15.5 L33.5 11.5 M14.5 36.5 L19.2 32.5 L24 36.5 L28.8 32.5 L33.5 36.5"))],
};
