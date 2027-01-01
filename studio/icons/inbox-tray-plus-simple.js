// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-plus-simple",
  label: "Inbox tray plus simple",
  group: "Desk & paper actions",
  story: "Tray fills, plus spins in",
  color: "#F783AC",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.6,
  simple: "inbox-tray-plus",
  line: `<g data-part="base"><path class="s n" d="M22.98 36.36 L9.12 36.36 L8.14 36.25 L7.67 36.11 L6.78 35.69 L6.38 35.4 L5.68 34.7 L5.16 33.87 L4.83 32.94 L4.72 31.96 L4.72 23.6 L10.09 9.26 L10.29 8.82 L10.82 8.02 L11.15 7.66 L11.92 7.08 L12.79 6.67 L13.26 6.54 L14.22 6.44 L27.78 6.44 L28.74 6.54 L29.21 6.67 L30.08 7.08 L30.85 7.66 L31.18 8.02 L31.71 8.82 L31.91 9.26 L36.93 22.67 L36.07 23.21 L35.23 23.26 L34.4 23.47 L33.62 23.82 L32.21 24.76 L31.12 26.11 L30.73 26.9 L30.41 27.7 L30 30.14 L28.28 30.29 L27.4 30.5 L26.61 30.84 L25.23 31.83 L24.57 32.43 L23.66 33.88 L23.24 35.52 Z"/><path d="M22.98 36.36 L9.12 36.36 L8.38 36.3 L7.44 36.03 L6.99 35.81 L6.38 35.4 L5.68 34.7 L5.27 34.09 L5.05 33.64 L4.83 32.94 L4.73 32.21 L4.72 23.6 L10.09 9.26 L10.53 8.4 L11.15 7.66 L11.72 7.21 L12.35 6.85 L13.26 6.54 L13.98 6.45 L28.02 6.45 L28.74 6.54 L29.21 6.67 L30.08 7.08 L30.67 7.5 L31.02 7.83 L31.47 8.4 L31.82 9.04 L37.02 22.91 M4.72 23.6 L13.52 23.6 L16.6 28.88 L25.4 28.88 L28.48 23.6 L33.86 23.6"/><path d="M16.16 16.12 H25.84"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z"/><path class="ko i" d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28"/><path class="ko i" d="M16.16 16.12 H25.84"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z" fill="#F783AC" stroke="#F783AC"/><path d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28" fill="none" stroke="#fff"/><path d="M16.16 16.12 H25.84" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
