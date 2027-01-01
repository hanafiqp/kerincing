// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-warning-simple",
  label: "Inbox tray warning simple",
  group: "Desk & paper actions",
  story: "Tray fills, warning wobbles",
  color: "#F783AC",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "inbox-tray-warning",
  line: `<g data-part="base"><path class="s n" d="M29.91 36.36 L8.63 36.33 L7.67 36.11 L6.78 35.69 L6.01 35.07 L5.39 34.3 L4.97 33.41 L4.75 32.45 L4.72 23.6 L10.09 9.26 L10.29 8.82 L10.82 8.02 L11.52 7.35 L12.35 6.85 L13.26 6.54 L13.74 6.46 L27.78 6.44 L28.74 6.54 L29.65 6.85 L30.08 7.08 L30.85 7.66 L31.47 8.4 L31.91 9.26 L36.59 21.75 L34.81 22.04 L33.96 22.37 L33.17 22.83 L32.43 23.34 L31.76 23.98 L30.71 25.52 L30.17 27.45 L30.12 31.75 L30.19 36.01 Z"/><path d="M29.91 36.36 L8.87 36.35 L7.9 36.19 L6.99 35.81 L6.19 35.24 L5.53 34.51 L5.16 33.87 L4.97 33.41 L4.83 32.94 L4.73 32.21 L4.72 23.6 L10.18 9.04 L10.53 8.4 L10.82 8.02 L11.15 7.66 L11.72 7.21 L12.35 6.85 L12.79 6.67 L13.74 6.46 L28.02 6.45 L28.74 6.54 L29.65 6.85 L30.28 7.21 L30.85 7.66 L31.33 8.21 L31.82 9.04 L36.59 21.75 M4.72 23.6 L13.52 23.6 L16.6 28.88 L25.4 28.88 L28.48 23.6 L31.9 23.6"/><path d="M16.16 16.12 H25.84"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z"/><path class="ko i" d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28"/><path class="ko i" d="M16.16 16.12 H25.84"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z" fill="#F783AC" stroke="#F783AC"/><path d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28" fill="none" stroke="#fff"/><path d="M16.16 16.12 H25.84" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
