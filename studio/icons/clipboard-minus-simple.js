// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-minus-simple",
  label: "Clipboard minus simple",
  group: "Basic documents",
  story: "Clip snaps, minus slides",
  color: "#1FA5A5",
  accent: "#FF8F4A",
  body: "wood",
  size: 0.9,
  simple: "clipboard-minus",
  line: `<path class="s n" d="M34.2 29.88 L34.17 12.11 L33.95 11.15 L33.53 10.26 L32.91 9.49 L32.54 9.16 L32.14 8.87 L31.25 8.45 L30.29 8.23 L29.8 8.2 L12.2 8.2 L11.71 8.23 L10.75 8.45 L10.29 8.64 L9.46 9.16 L8.76 9.86 L8.47 10.26 L8.05 11.15 L7.83 12.11 L7.8 31.36 L7.83 33.33 L8.05 34.29 L8.24 34.75 L8.76 35.58 L9.46 36.28 L10.29 36.8 L11.22 37.13 L11.71 37.21 L22.96 37.24 L23.2 36.54 L23.27 35.17 L23.45 34.5 L24.02 33.24 L24.39 32.66 L25.94 31.24 L27.21 30.61 L27.85 30.37 L28.57 30.24 L30.59 30.12 L33.53 30.16 L33.9 30.11 Z"/><g data-part="clip"><path class="s" d="M17.48 4.68 H24.52 A2.64 2.64 0 0 1 27.16 7.32 V9.52 A2.64 2.64 0 0 1 24.52 12.16 H17.48 A2.64 2.64 0 0 1 14.84 9.52 V7.32 A2.64 2.64 0 0 1 17.48 4.68 Z"/></g><path d="M14.84 8.2 L11.71 8.23 L10.98 8.37 L10.29 8.64 L9.46 9.16 L8.76 9.86 L8.35 10.47 L7.97 11.38 L7.86 11.86 L7.8 12.6 L7.8 32.84 L7.86 33.58 L7.97 34.06 L8.24 34.75 L8.47 35.18 L8.76 35.58 L9.27 36.12 L10.07 36.69 L10.52 36.91 L11.22 37.13 L12.2 37.24 L23.11 37.24 M34.2 30.09 L34.2 12.6 L34.14 11.86 L33.95 11.15 L33.53 10.26 L33.08 9.67 L32.35 9.01 L31.48 8.53 L30.78 8.31 L30.05 8.21 L27.16 8.2"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M14.84 8.2 H12.2 A4.4 4.4 0 0 0 7.8 12.6 V32.84 A4.4 4.4 0 0 0 12.2 37.24 H29.8 A4.4 4.4 0 0 0 34.2 32.84 V12.6 A4.4 4.4 0 0 0 29.8 8.2 H27.16"/><g data-part="clip"><path class="gap b" d="M17.48 4.68 H24.52 A2.64 2.64 0 0 1 27.16 7.32 V9.52 A2.64 2.64 0 0 1 24.52 12.16 H17.48 A2.64 2.64 0 0 1 14.84 9.52 V7.32 A2.64 2.64 0 0 1 17.48 4.68 Z"/><path class="b" d="M17.48 4.68 H24.52 A2.64 2.64 0 0 1 27.16 7.32 V9.52 A2.64 2.64 0 0 1 24.52 12.16 H17.48 A2.64 2.64 0 0 1 14.84 9.52 V7.32 A2.64 2.64 0 0 1 17.48 4.68 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.84 8.2 H12.2 A4.4 4.4 0 0 0 7.8 12.6 V32.84 A4.4 4.4 0 0 0 12.2 37.24 H29.8 A4.4 4.4 0 0 0 34.2 32.84 V12.6 A4.4 4.4 0 0 0 29.8 8.2 H27.16" fill="#1FA5A5" stroke="#1FA5A5"/><g data-part="clip"><path d="M17.48 4.68 H24.52 A2.64 2.64 0 0 1 27.16 7.32 V9.52 A2.64 2.64 0 0 1 24.52 12.16 H17.48 A2.64 2.64 0 0 1 14.84 9.52 V7.32 A2.64 2.64 0 0 1 17.48 4.68 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17.48 4.68 H24.52 A2.64 2.64 0 0 1 27.16 7.32 V9.52 A2.64 2.64 0 0 1 24.52 12.16 H17.48 A2.64 2.64 0 0 1 14.84 9.52 V7.32 A2.64 2.64 0 0 1 17.48 4.68 Z" fill="#1FA5A5" stroke="#1FA5A5"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {clip: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, material: "stapler", part: "clip", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
