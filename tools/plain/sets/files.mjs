// Files, folders, mail, calendars and other paper things.
// Simple signs (check, x, plus, arrow) stand large in the middle of the thing; signs that need more room (clock, lock, lens) stand in the corner.
import { P, R, C, dot, part, pair } from "../kit.mjs";

// ---- signs for the middle of a thing, round (x, y) ----
const at = (x, y) => ({
  check: P(`M${x - 7} ${y + 0.5} L${x - 2} ${y + 5.5} L${x + 7} ${y - 5}`),
  x: P(`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`),
  minus: P(`M${x - 6.5} ${y} H${x + 6.5}`),
  plus: P(`M${x} ${y - 6.5} V${y + 6.5} M${x - 6.5} ${y} H${x + 6.5}`),
  down: P(`M${x} ${y - 7} V${y + 6} M${x - 6} ${y} L${x} ${y + 6} L${x + 6} ${y}`),
  up: P(`M${x} ${y + 7} V${y - 6} M${x - 6} ${y} L${x} ${y - 6} L${x + 6} ${y}`),
});
const SMALL_PLUS = P("M24 25 V36 M18.5 30.5 H29.5"), LENS = part("lens", C(33, 33, 6.5)) + P("M38 38 L43.5 43.5");
const mark = (...s) => part("mark", ...s);

// ---- file ----
const PAGE = P("M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z M28 5.5 V16.5 H39");
const PAGE_LEFT = P("M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z M25 4.5 V15.5 H36"); // room for a corner sign
const inFile = at(24, 28.5);
const lift = { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" };
const file = (sign, step) => ({ draw: [part("page", PAGE, mark(sign))], motion: [lift, { part: "mark", delay: 150, ...step }] });
const fileCorner = (sign, step) => ({ draw: [part("page", pair(PAGE_LEFT, sign))], motion: [lift, { part: "mark", delay: 150, ...step }] });

// ---- folder (the outline of "folder" in the kolibri set) ----
const FOLDER = P("M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z");
const FOLDER_LEFT = P("M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z");
const inFolder = at(24, 27.5);
const nudge = (part, by = [0, -2]) => ({ verb: "slide", part, by, hold: 60, material: "paper", sfx: "rustle" });
const folder = (sign, step) => ({ draw: [part("front", FOLDER, mark(sign))], motion: [nudge("front"), { part: "mark", delay: 150, ...step }] });

// ---- calendar ----
const CALENDAR = R(7, 8.5, 34, 34, 7) + P("M7 18.5 H41 M16 4.5 V12 M32 4.5 V12");
const CALENDAR_LEFT = R(4.5, 8, 34, 33, 7) + P("M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5");
const inCalendar = at(24, 30.5);
const press = { verb: "press", part: "page", depth: 1.6, sfx: "none" };
const leaf = { ...press, sfx: "rustle" };

// ---- mail ----
const MAIL = R(4.5, 7.5, 38, 29, 7) + part("flap", P("M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"));
const mail = (sign, step) => ({ draw: [pair(MAIL, sign)], motion: [{ verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper" }, { part: "mark", delay: 150, ...step }] });

// ---- bookmark, clipboard ----
const RIBBON = P("M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z");
const inRibbon = at(24, 19);
const BOARD = P("M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31");
const CLIP = R(17, 5, 14, 8.5, 3);

export default {
  "calendar-check": { draw: [part("page", CALENDAR, part("check", inCalendar.check))], motion: [press, { verb: "pop", part: "check", scale: 1.2, tone: "none", sfx: "success", delay: 60 }] },
  "calendar-add": { draw: [CALENDAR, part("badge", SMALL_PLUS)], motion: [{ verb: "spin", part: "badge", pivot: [24, 30.5], turns: 1, duration: 520, sound: "none" }, { verb: "pop", part: "badge", scale: 1.2, tone: "pop", delay: 620 }] },
  "calendar-x": { draw: [part("page", CALENDAR, mark(P("M19.5 26 L28.5 35 M28.5 26 L19.5 35")))], motion: [leaf, { verb: "ring", part: "mark", pivot: [24, 30.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 }] },
  "calendar-minus": { draw: [part("page", CALENDAR, mark(inCalendar.minus))], motion: [leaf, { verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150 }] },
  "calendar-clock": { draw: [part("page", pair(CALENDAR_LEFT, "clock"))], motion: [leaf, { verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50 }] },
  "calendar-user": { draw: [part("page", pair(CALENDAR_LEFT, "user"))], motion: [leaf, { verb: "ring", part: "mark", pivot: [36.5, 43], amp: 8, cycles: 2, tone: "none", sfx: "greet", delay: 150 }] },
  "file-text": [part("page", PAGE, mark(P("M17 19 H20 M17 27 H31 M17 35 H31")))],
  document: { draw: [part("front", PAGE, P("M17 26 H31 M17 34 H26"))], motion: [{ verb: "slide", part: "front", by: [0, -2.5], hold: 160, sfx: "rustle", material: "paper" }] },
  "add-file": { draw: [part("sheet", PAGE, part("badge", inFile.plus))], motion: [{ verb: "slide", part: "sheet", by: [0, -2.5], hold: 260, material: "none", sfx: "rustle" }, { verb: "pop", part: "badge", scale: 1.25, delay: 220 }] },
  "file-minus": file(inFile.minus, { verb: "slide", by: [-3, 0], hold: 90, sfx: "remove" }),
  "file-check": file(inFile.check, { verb: "pop", scale: 1.25, sfx: "success" }),
  "file-x": file(inFile.x, { verb: "ring", pivot: [24, 28.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }),
  "file-search": { draw: [pair(PAGE_LEFT, LENS, { mark: "glass" })], motion: [{ verb: "slide", part: "glass", by: [-2.4, -2.4], hold: 420, material: "none" }, { verb: "pop", part: "lens", scale: 1.15, delay: 300, sfx: "sparkle" }] },
  "file-lock": { draw: [part("page", pair(PAGE_LEFT, "lock"))], motion: [lift, { verb: "slide", part: "shackle", by: [0, -2.5], hold: 320, sfx: "latch", delay: 150 }] },
  "file-download": file(inFile.down, { verb: "slide", by: [0, 2.5], hold: 80, sfx: "drop" }),
  "file-upload": file(inFile.up, { verb: "slide", by: [0, -3], hold: 80, sfx: "sent" }),
  "file-edit": fileCorner("edit", { verb: "ring", pivot: [36.5, 36.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write" }),
  "file-clock": { draw: [part("page", pair(PAGE_LEFT, "clock"))], motion: [lift, { verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50 }] },
  "file-code": file(P("M20 23 L15.5 28.5 L20 34 M28 23 L32.5 28.5 L28 34"), { verb: "pop", scale: 1.12, sfx: "pair", beats: 2, gap: 190 }),
  "file-zip": { draw: [part("page", PAGE), part("band", P("M20 12.5 V14 M20 20 V21.5"), R(16, 28, 8, 8, 2.5))], motion: [{ verb: "press", part: "page", depth: 1.4, sfx: "none" }, { verb: "pop", part: "band", scale: 1.07, sfx: "rattle" }] },
  files: { draw: [part("back", P("M6.5 15 V37.5 A5 5 0 0 0 11.5 42.5 H29")), part("front", P("M31 5 H20 A5 5 0 0 0 15 10 V29 A5 5 0 0 0 20 34 H37 A5 5 0 0 0 42 29 V16 Z M31 5 V16 H42"))], motion: [{ verb: "slide", part: "back", by: [-1.5, 1], hold: 160, material: "paper" }, { verb: "slide", part: "front", by: [1.6, -1.2], hold: 120, delay: 60, sfx: "none" }] },
  "file-chart": [part("page", PAGE, mark(part("bar1", P("M16.7 30 V35")), part("bar2", P("M24 23 V35")), part("bar3", P("M31.3 27 V35"))))],
  "file-dollar": file(P("M28.6 23.3 C27.6 21.7 26 21 24 21 C21.2 21 19.2 22.3 19.2 24.4 C19.2 29.2 28.9 26.9 28.9 31.6 C28.9 33.8 26.8 35 24 35 C21.8 35 20 34.2 19 32.6 M24 18 V21 M24 35 V37"), { verb: "pop", scale: 1.15, sfx: "coin" }),
  "folder-open": { draw: [part("sheet", P("M6 37.5 V12.5 A4.5 4.5 0 0 1 10.5 8 H16.8 A4.5 4.5 0 0 1 20.4 9.8 L22.7 13 H33.5 A4.5 4.5 0 0 1 38 17.5 V21")), part("front", P("M9 40.5 C6.8 40.5 5.4 38.9 6.2 36.8 L11.4 23.6 A4 4 0 0 1 15.1 21 H41 A2.6 2.6 0 0 1 43.5 24.5 L38.9 37.4 A4.5 4.5 0 0 1 34.6 40.5 Z"))], motion: [{ verb: "open", part: "front", hinge: [24, 40.5], mode: "fold", axis: "y", fold: 0.7, hold: 420, material: "paper" }] },
  "folder-minus": folder(inFolder.minus, { verb: "slide", by: [-4, 0], hold: 90, sfx: "remove" }),
  "folder-check": folder(inFolder.check, { verb: "pop", scale: 1.25, sfx: "success" }),
  "folder-x": folder(inFolder.x, { verb: "ring", pivot: [24, 27.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }),
  "folder-search": { draw: [part("front", pair(FOLDER_LEFT, LENS))], motion: [nudge("front"), { verb: "slide", part: "mark", by: [-2.4, -2.4], hold: 160, sfx: "look", delay: 150 }] },
  "folder-lock": { draw: [part("front", pair(FOLDER_LEFT, "lock"))], motion: [nudge("front"), { verb: "slide", part: "shackle", by: [0, -2.5], hold: 320, sfx: "latch", delay: 150 }] },
  "folder-download": folder(inFolder.down, { verb: "slide", by: [0, 2], hold: 80, sfx: "drop" }),
  "folder-upload": folder(inFolder.up, { verb: "slide", by: [0, -2], hold: 80, sfx: "sent" }),
  "folder-tree": { draw: [part("stem", P("M8 5 V30.5 A5 5 0 0 0 13 35.5 H20 M8 14 H20")), part("one", P("M20 18 V7 A2 2 0 0 1 22 5 H27.5 L30.5 8.5 H40 A2 2 0 0 1 42 10.5 V18 A2 2 0 0 1 40 20 H22 A2 2 0 0 1 20 18 Z")), part("two", P("M20 41 V30 A2 2 0 0 1 22 28 H27.5 L30.5 31.5 H40 A2 2 0 0 1 42 33.5 V41 A2 2 0 0 1 40 43 H22 A2 2 0 0 1 20 41 Z"))], motion: [{ verb: "slide", part: "one", by: [1.8, 0], hold: 30, sfx: "rustle" }, { verb: "slide", part: "two", by: [1.8, 0], hold: 30, delay: 160, sfx: "rustle" }] },
  "mail-open": { draw: [part("hood", P("M5.5 20 L21.2 7.6 A4.5 4.5 0 0 1 26.8 7.6 L42.5 20")), part("pocket", P("M5.5 20 V37 A5 5 0 0 0 10.5 42 H37.5 A5 5 0 0 0 42.5 37 V20 L26.6 30.6 A4.7 4.7 0 0 1 21.4 30.6 Z"))], motion: [{ verb: "open", part: "hood", hinge: [24, 20], mode: "fold", fold: 0.7, hold: 200, material: "paper" }, { verb: "press", part: "pocket", depth: 1.2, delay: 520, sfx: "none" }] },
  "mail-check": mail("check", { verb: "pop", scale: 1.2, sfx: "success" }),
  "mail-plus": mail("plus", { verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add" }),
  "mail-x": mail("x", { verb: "ring", pivot: [36.75, 36.75], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }),
  "mail-search": mail(LENS, { verb: "slide", by: [-1.4, -1.4], hold: 160, sfx: "look" }),
  "inbox-tray": { draw: [P("M5.5 26.5 L11.6 10.2 A5 5 0 0 1 16.3 7 H31.7 A5 5 0 0 1 36.4 10.2 L42.5 26.5 V36 A5 5 0 0 1 37.5 41 H10.5 A5 5 0 0 1 5.5 36 Z M5.5 26.5 H15.5 L19 32.5 H29 L32.5 26.5 H42.5"), part("letter", P("M18.5 18 H29.5"))], motion: [{ verb: "slide", part: "letter", by: [0, -3], hold: 260, material: "none", sfx: "rustle" }] },
  archive: { draw: [part("box", P("M8.5 17.5 V36 A5 5 0 0 0 13.5 41 H34.5 A5 5 0 0 0 39.5 36 V17.5 M19 26.5 H29")), part("lid", R(5, 7, 38, 10.5, 3))], motion: [{ verb: "slide", part: "lid", by: [0, -3], hold: 220, material: "drawer" }] },
  bookmark: [part("ribbon", RIBBON)],
  "bookmark-plus": { draw: [part("ribbon", RIBBON, mark(inRibbon.plus))], motion: [{ verb: "slide", part: "ribbon", by: [0, 2.5], hold: 50, material: "drawer", sfx: "touch" }, { verb: "spin", part: "mark", pivot: [24, 19], turns: 1, duration: 520, sfx: "add", delay: 150 }] },
  "bookmark-check": { draw: [part("ribbon", RIBBON, mark(inRibbon.check))], motion: [{ verb: "slide", part: "ribbon", by: [0, 2.5], hold: 50, material: "drawer", sfx: "touch" }, { verb: "pop", part: "mark", scale: 1.2, sfx: "success", delay: 150 }] },
  clipboard: { draw: [part("sheet", BOARD), part("clip", CLIP)], motion: [{ verb: "slide", part: "clip", by: [0, -2], hold: 220, material: "stapler" }] },
  "clipboard-check": { draw: [part("sheet", BOARD), part("clip", CLIP), mark(at(24, 27.5).check)], motion: [{ verb: "slide", part: "clip", by: [0, -2], hold: 50, material: "stapler", sfx: "touch" }, { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 }] },
  "clipboard-list": [part("all", BOARD, CLIP, dot(16.7, 24), dot(16.7, 33), P("M24 24 H31.5 M24 33 H31.5"))],
  "sticky-note": { draw: [part("note", P("M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5"))], motion: [{ verb: "open", part: "note", hinge: [24, 6], mode: "fold", fold: 0.86, hold: 60, material: "paper" }] },
  book: { draw: [part("cover", P("M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37 M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5"))], motion: [{ verb: "open", part: "cover", hinge: [9, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper" }] },
  "image-plus": { draw: [pair(part("frame", R(5, 7, 36, 33, 7), P("M6.5 35.5 L19 23.5 L29 34")) + part("sun", C(30, 17, 3)), "plus")], motion: [{ verb: "slide", part: "sun", by: [-4, -1], hold: 100, sfx: "shutter" }, { verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150 }] },
};
