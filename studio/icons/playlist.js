import { solid, gloss } from "./kit.js";
const C = { base: "#D946EF", shade: "#A923C0", light: "#F8DDFC", note: "#FFC94D", noteShade: "#D99A1A" };
// A list of songs: two long rows and a short one, with an eighth note dancing beside the short row.
const ROWS = [[4, 6, 26], [4, 16.5, 26], [4, 27, 16]];
const RH = 7.5;
const row = ([x, y, w]) => `M${x + RH / 2} ${y} H${x + w - RH / 2} A${RH / 2} ${RH / 2} 0 0 1 ${x + w - RH / 2} ${y + RH} H${x + RH / 2} A${RH / 2} ${RH / 2} 0 0 1 ${x + RH / 2} ${y} Z`;
const LIST = ROWS.map(row).join(" ");
// Note: round head at the foot of a stem, a curled flag at the top. One outline.
const NOTE = "M33.5 12 A2 2 0 0 1 35.5 10 H37.5 Q44.5 11 44.5 19 Q42 16 39 16 V36.5 A6 6 0 1 1 33.5 31 Z";
export default {
  name: "playlist", label: "Playlist", group: "Media controls", story: "Note dances beside the song list", color: C.base,
  accent: C.note,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="list">${solid(LIST, C, 1.4)}${gloss(7.5, 7.6, 10)}</g>
  <g data-part="note">${solid(NOTE, { base: C.note, shade: C.noteShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="list"><path d="${LIST}"/></g>
  <g data-part="note"><path d="${NOTE}"/></g>`,
  line: `
  <g data-part="list">${ROWS.map((r) => `<path class="s" d="${row(r)}"/>`).join("")}</g>
  <g data-part="note"><path class="s ac" d="${NOTE}"/></g>`,
  parts: { list: null, note: null },
  motion: [
    { verb: "ring", part: "note", pivot: [33, 41], style: "swing", amp: 14, cycles: 2, tone: "none", sfx: "music" },
    { verb: "pop", part: "list", scale: 1.04, beats: 2, gap: 200, origin: "0% 50%", tone: "none" },
  ],
  pen: { 0: "M28.7 9.75 L5.3 9.75", 1: "M28.7 20.25 L5.3 20.25", 2: "M18.7 30.75 L5.3 30.75", 3: [27.2, 6.7] },
};
