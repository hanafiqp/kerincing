// File types: the top of a page, and the letters of the ending under it.
import { LETTERS } from "../../family/letters.mjs";
import { P, part } from "../kit.mjs";
const MORE = { i: [[[0, -3.8], [0, 3.8]]], 3: [[[-2.2, -3.8], [2.2, -3.8], [-0.2, -0.8], [2.2, 0.6], [2.2, 2.4], [0.8, 3.8], [-2.2, 3.8]]], 4: [[[1.2, 3.8], [1.2, -3.8], [-2.4, 1.6], [2.6, 1.6]]] };
const TOP = 27.5, HIGH = 14.5, r = (v) => +v.toFixed(2);
export function word(text) {
  const wide = { 1: 12, 2: 13, 3: 9.4, 4: 6.2 }[text.length], all = [...text].map((c) => { const s = MORE[c] ?? LETTERS[c], x = s.flat().map(([v]) => v), a = Math.min(...x), w = Math.max(...x) - a; return { s, a, w, now: w ? wide * (c === "m" || c === "w" ? 1.15 : 1) : 0 }; });
  const ink = all.reduce((n, c) => n + c.now, 0), gap = Math.min(8.5, (39.6 - ink) / (all.length - 1 || 1)); let x = 24 - (ink + gap * (all.length - 1)) / 2;
  return all.map(({ s, a, w, now }) => { const d = s.map((l) => `M${l.map(([u, v]) => `${r(x + (w ? ((u - a) / w) * now : 0))} ${r(TOP + ((v + 3.8) / 7.6) * HIGH)}`).join(" L")}`).join(" "); x += now + gap; return d; }).join(" ");
}
const NAMES = "ai bak css csv doc env exe gif go html ics iso jpg js json log md mp3 mp4 php png ppt psd py rb rs sql svg ts ttf txt wav xls xml yml".split(" ");
export default Object.fromEntries(NAMES.map((n) => [`file-${n}`, { draw: [part("page", P("M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"), P("M28 4.5 V15 H38.5")), part("band", P(word(n)))], say: { shut: [0], line: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] } }]));
