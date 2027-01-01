// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "banknote-minus-simple",
  label: "Banknote minus simple",
  group: "Basic shopping",
  story: "Notes fan out, minus slides",
  color: "#4CC38A",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.5,
  simple: "banknote-minus",
  line: `<g data-part="note"><path class="s n" d="M24.24 32.84 L7.31 32.81 L6.82 32.73 L5.89 32.4 L5.06 31.88 L4.69 31.55 L4.07 30.78 L3.65 29.89 L3.51 29.42 L3.4 28.44 L3.43 13.87 L3.51 13.38 L3.84 12.45 L4.07 12.02 L4.69 11.25 L5.46 10.63 L6.35 10.21 L6.82 10.07 L7.8 9.96 L30.71 9.96 L34.2 9.96 L35.18 10.07 L36.11 10.4 L36.94 10.92 L37.31 11.25 L37.64 11.62 L38.16 12.45 L38.49 13.38 L38.6 14.36 L38.6 28.44 L38.57 28.93 L38.35 29.89 L37.86 30.14 L37.45 30.17 L36.66 30.1 L35.47 30.18 L34.18 30.11 L33.27 30.18 L30.89 30.12 L29.32 30.13 L28.46 30.22 L27.59 30.39 L26.8 30.7 L25.42 31.63 L24.86 32.22 Z"/><path class="s lt" d="M25.93 21.4 A4.93 4.93 0 0 1 21 26.33 A4.93 4.93 0 0 1 16.07 21.4 A4.93 4.93 0 0 1 21 16.47 A4.93 4.93 0 0 1 25.93 21.4 Z"/><path d="M24.24 32.84 L7.55 32.83 L6.82 32.73 L5.89 32.4 L5.06 31.88 L4.36 31.18 L3.95 30.57 L3.65 29.89 L3.51 29.42 L3.41 28.69 L3.43 13.87 L3.57 13.14 L3.84 12.45 L4.07 12.02 L4.52 11.43 L5.06 10.92 L5.67 10.51 L6.12 10.29 L6.82 10.07 L7.8 9.96 L34.2 9.96 L34.94 10.02 L35.42 10.13 L36.11 10.4 L36.54 10.63 L37.31 11.25 L37.93 12.02 L38.35 12.91 L38.57 13.87 L38.6 28.44 L38.54 29.18 L38.35 29.89"/><circle class="pt" cx="10.62" cy="21.4" r="2.4"/><circle class="pt" cx="31.38" cy="21.4" r="2.4"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M7.8 9.96 H34.2 A4.4 4.4 0 0 1 38.6 14.36 V28.44 A4.4 4.4 0 0 1 34.2 32.84 H7.8 A4.4 4.4 0 0 1 3.4 28.44 V14.36 A4.4 4.4 0 0 1 7.8 9.96 Z"/><path class="ko i" d="M25.93 21.4 A4.93 4.93 0 0 1 21 26.33 A4.93 4.93 0 0 1 16.07 21.4 A4.93 4.93 0 0 1 21 16.47 A4.93 4.93 0 0 1 25.93 21.4 Z"/><circle class="ko pt" cx="10.62" cy="21.4" r="2.4"/><circle class="ko pt" cx="31.38" cy="21.4" r="2.4"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M7.8 9.96 H34.2 A4.4 4.4 0 0 1 38.6 14.36 V28.44 A4.4 4.4 0 0 1 34.2 32.84 H7.8 A4.4 4.4 0 0 1 3.4 28.44 V14.36 A4.4 4.4 0 0 1 7.8 9.96 Z" fill="#4CC38A" stroke="#4CC38A"/><path d="M25.93 21.4 A4.93 4.93 0 0 1 21 26.33 A4.93 4.93 0 0 1 16.07 21.4 A4.93 4.93 0 0 1 21 16.47 A4.93 4.93 0 0 1 25.93 21.4 Z" fill="none" stroke="#fff"/><circle cx="10.62" cy="21.4" r="2.4" fill="#fff"/><circle cx="31.38" cy="21.4" r="2.4" fill="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "ring", pivot: [4.3, 21.4], amp: 8, cycles: 1, tone: "none", sfx: "touch", part: "note"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
