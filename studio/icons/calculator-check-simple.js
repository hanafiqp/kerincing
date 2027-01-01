// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calculator-check-simple",
  label: "Calculator check simple",
  group: "Desk & paper actions",
  story: "Keys tap, check lands",
  color: "#22C55E",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "calculator-check",
  line: `<g data-part="base"><path class="s n" d="M22.75 38.12 L11.27 38.09 L10.78 38.01 L9.85 37.68 L9.02 37.16 L8.32 36.46 L7.8 35.63 L7.47 34.7 L7.36 33.72 L7.36 9.08 L7.47 8.1 L7.8 7.17 L8.03 6.74 L8.65 5.97 L9.42 5.35 L10.31 4.93 L10.78 4.79 L11.76 4.68 L30.73 4.71 L31.69 4.93 L32.15 5.12 L32.98 5.64 L33.68 6.34 L34.2 7.17 L34.53 8.1 L34.64 9.08 L34.64 31.75 L34.51 32.16 L34.19 32.66 L33.5 32.02 L32.79 31.54 L31.33 30.91 L30.54 30.69 L29.09 30.65 L27.66 30.91 L27.02 31.18 L25.76 31.87 L24.26 33.38 L23.57 34.62 L23.38 35.29 L23.22 35.97 L23.11 37.38 Z"/><path d="M23 38.12 L11.76 38.12 L11.02 38.06 L10.08 37.79 L9.63 37.57 L9.02 37.16 L8.32 36.46 L7.91 35.85 L7.69 35.4 L7.47 34.7 L7.36 33.72 L7.37 8.83 L7.42 8.34 L7.61 7.63 L8.03 6.74 L8.65 5.97 L9.02 5.64 L9.63 5.23 L10.31 4.93 L10.78 4.79 L11.76 4.68 L30.49 4.69 L31.46 4.85 L32.15 5.12 L32.98 5.64 L33.52 6.15 L33.97 6.74 L34.31 7.4 L34.53 8.1 L34.63 8.83 L34.64 31.98"/><path d="M14.84 12.6 H27.16"/><circle class="pt" cx="14.66" cy="21.84" r="2.4"/><circle class="pt" cx="21" cy="21.84" r="2.4"/><circle class="pt" cx="14.66" cy="30.2" r="2.4"/><circle class="pt" cx="21" cy="30.2" r="2.4"/><path d="M27.34 21.84 V30.2"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 4.68 H30.24 A4.4 4.4 0 0 1 34.64 9.08 V33.72 A4.4 4.4 0 0 1 30.24 38.12 H11.76 A4.4 4.4 0 0 1 7.36 33.72 V9.08 A4.4 4.4 0 0 1 11.76 4.68 Z"/><path class="ko i" d="M14.84 12.6 H27.16"/><circle class="ko pt" cx="14.66" cy="21.84" r="2.4"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/><circle class="ko pt" cx="14.66" cy="30.2" r="2.4"/><circle class="ko pt" cx="21" cy="30.2" r="2.4"/><path class="ko i" d="M27.34 21.84 V30.2"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 4.68 H30.24 A4.4 4.4 0 0 1 34.64 9.08 V33.72 A4.4 4.4 0 0 1 30.24 38.12 H11.76 A4.4 4.4 0 0 1 7.36 33.72 V9.08 A4.4 4.4 0 0 1 11.76 4.68 Z" fill="#22C55E" stroke="#22C55E"/><path d="M14.84 12.6 H27.16" fill="none" stroke="#fff"/><circle cx="14.66" cy="21.84" r="2.4" fill="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/><circle cx="14.66" cy="30.2" r="2.4" fill="#fff"/><circle cx="21" cy="30.2" r="2.4" fill="#fff"/><path d="M27.34 21.84 V30.2" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
