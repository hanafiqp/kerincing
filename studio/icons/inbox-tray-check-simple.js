// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-check-simple",
  label: "Inbox tray check simple",
  group: "Desk & paper actions",
  story: "Tray fills, check lands",
  color: "#F783AC",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "inbox-tray-check",
  line: `<g data-part="base"><path class="s n" d="M22.98 36.36 L8.63 36.33 L8.14 36.25 L7.21 35.92 L6.38 35.4 L5.68 34.7 L5.16 33.87 L4.83 32.94 L4.72 31.96 L4.72 23.6 L10.09 9.26 L10.53 8.4 L11.15 7.66 L11.52 7.35 L12.35 6.85 L12.79 6.67 L13.26 6.54 L14.22 6.44 L28.26 6.46 L29.21 6.67 L30.08 7.08 L30.85 7.66 L31.47 8.4 L31.71 8.82 L37.28 23.6 L37.28 28.52 L36.71 29.65 L34.22 32.53 L32.69 31.48 L31.78 31.05 L30.87 30.79 L29.91 30.62 L28.98 30.63 L28.1 30.78 L27.22 31.03 L26.43 31.41 L25.07 32.5 L24.43 33.14 L23.93 33.87 L23.57 34.67 L23.36 35.51 Z"/><path d="M22.98 36.36 L9.12 36.36 L8.38 36.3 L7.9 36.19 L7.21 35.92 L6.78 35.69 L6.19 35.24 L5.68 34.7 L5.39 34.3 L4.97 33.41 L4.78 32.7 L4.72 31.96 L4.72 23.6 L10.18 9.04 L10.53 8.4 L10.98 7.83 L11.52 7.35 L12.13 6.96 L13.03 6.6 L13.98 6.45 L28.02 6.45 L28.74 6.54 L29.43 6.75 L30.08 7.08 L30.67 7.5 L31.33 8.21 L31.71 8.82 L31.91 9.26 L37.28 23.6 L37.28 28.76 M4.72 23.6 L13.52 23.6 L16.6 28.88 L25.4 28.88 L28.48 23.6 L37.28 23.6"/><path d="M16.16 16.12 H25.84"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z"/><path class="ko i" d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28"/><path class="ko i" d="M16.16 16.12 H25.84"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z" fill="#F783AC" stroke="#F783AC"/><path d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28" fill="none" stroke="#fff"/><path d="M16.16 16.12 H25.84" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
