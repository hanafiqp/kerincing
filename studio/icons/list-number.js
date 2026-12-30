const C = { base: "#FF9F1C", shade: "#D97C06", light: "#FFEFD2" };
// Same page as the align icons. Three rows (not four), so the markers stay readable at 24px.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
// [top, width] of each line of text
const ROWS = [[10.25, 15.5], [21.25, 11.5], [32.25, 15.5]];
const bar = ([y, w]) => `M24.25 ${y} H${21.5 + w - 2.75} A2.75 2.75 0 0 1 ${21.5 + w - 2.75} ${y + 5.5} H24.25 A2.75 2.75 0 0 1 24.25 ${y} Z`;
// 1, 2 and 3 as pen lines (line layer) and as the outlines of the same lines, 2.8 thick.
const PEN = ["M12.4 10.8 L15 9.4 V16.8", "M11.9 21.4 L13.2 20.2 H15.6 L16.7 21.6 L16.4 23.2 L11.9 27.8 H17", "M12 31.4 H16.6 L14.2 34.2 L16.2 34.9 L16.7 36.8 L15.6 38.6 L13.6 39 L11.9 38.2"];
const FAT = [
  "M11.74 9.57 L14.34 8.17 A1.4 1.4 0 0 1 16.4 9.4 L16.4 16.8 A1.4 1.4 0 0 1 13.6 16.8 L13.6 11.74 L13.06 12.03 A1.4 1.4 0 0 1 11.74 9.57 Z",
  "M11.02 20.44 L12.32 19.24 A1.3 1.3 0 0 1 13.2 18.9 L15.6 18.9 A1.3 1.3 0 0 1 16.62 19.4 L17.72 20.8 A1.3 1.3 0 0 1 17.98 21.84 L17.68 23.44 A1.3 1.3 0 0 1 17.33 24.11 L14.99 26.5 L17 26.5 A1.3 1.3 0 0 1 17 29.1 L11.9 29.1 A1.3 1.3 0 0 1 10.97 26.89 L15.19 22.57 L15.31 21.94 L14.97 21.5 L13.71 21.5 L12.78 22.36 A1.3 1.3 0 0 1 11.02 20.44 Z",
  "M12 30.1 L16.6 30.1 A1.3 1.3 0 0 1 17.59 32.25 L16.43 33.6 L16.63 33.67 A1.3 1.3 0 0 1 17.46 34.57 L17.96 36.47 A1.3 1.3 0 0 1 17.81 37.48 L16.71 39.28 A1.3 1.3 0 0 1 15.85 39.87 L13.85 40.27 A1.3 1.3 0 0 1 13.05 40.18 L11.35 39.38 A1.3 1.3 0 0 1 12.45 37.02 L13.77 37.64 L14.79 37.44 L15.3 36.59 L15.12 35.9 L13.77 35.43 A1.3 1.3 0 0 1 13.21 33.35 L13.77 32.7 L12 32.7 A1.3 1.3 0 0 1 12 30.1 Z",
];
const each = (fn) => ROWS.map((r, i) => fn(bar(r), i, i + 1)).join("\n  ");
export default {
  name: "list-number", label: "Numbered list", group: "Text format", story: "One, two, three count in", color: C.base,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="${C.shade}" transform="translate(0 2)"/><path d="${PAGE}" fill="${C.base}"/>
  <rect class="hl" x="9" y="6" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
  ${each((d, i, n) => `<path data-part="row${n}" d="${d}" fill="${C.light}"/><path data-part="no${n}" d="${FAT[i]}" fill="#fff"/>`)}
</svg>`,
  glyph: `
  <path d="${PAGE}"/>
  ${each((d, i, n) => `<path data-part="row${n}" class="ko" d="${d}"/><path data-part="no${n}" class="ko" d="${FAT[i]}"/>`)}`,
  line: `
  <path class="s" d="${PAGE}"/>
  ${each((d, i, n) => `<path data-part="row${n}" class="s lt" d="${d}"/><path data-part="no${n}" d="${PEN[i]}"/>`)}`,
  parts: { row1: null, row2: null, row3: null, no1: null, no2: null, no3: null },
  motion: [1, 2, 3].flatMap((n) => [
    { verb: "pop", part: `no${n}`, scale: 1.4, delay: (n - 1) * 230, sfx: n === 1 ? "count" : "none" },
    { verb: "slide", part: `row${n}`, by: [2.5, 0], hold: 40, material: "none", delay: (n - 1) * 230 },
  ]),
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
};
