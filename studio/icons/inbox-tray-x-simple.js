// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-x-simple",
  label: "Inbox tray x simple",
  group: "Desk & paper actions",
  story: "Tray fills, x shakes no",
  color: "#F783AC",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "inbox-tray-x",
  line: `<g data-part="base"><path class="s n" d="M26.94 36.36 L8.63 36.33 L8.14 36.25 L7.21 35.92 L6.38 35.4 L5.68 34.7 L5.16 33.87 L4.97 33.41 L4.83 32.94 L4.72 31.96 L4.72 23.6 L10.09 9.26 L10.29 8.82 L10.82 8.02 L11.52 7.35 L12.35 6.85 L13.26 6.54 L13.74 6.46 L28.26 6.46 L29.21 6.67 L30.08 7.08 L30.48 7.35 L30.85 7.66 L31.47 8.4 L31.91 9.26 L37.28 23.6 L37.28 27.04 L36.67 27.65 L35.34 26.45 L33.74 25.55 L32.87 25.29 L31.11 25.15 L30.23 25.27 L28.59 25.87 L27.14 26.84 L26.53 27.47 L26.05 28.2 L25.69 29.01 L25.39 29.83 L25.16 31.57 L25.22 32.45 L25.75 34.17 L26.7 35.71 Z"/><path d="M27.19 36.36 L8.63 36.33 L7.67 36.11 L6.78 35.69 L6.01 35.07 L5.68 34.7 L5.27 34.09 L4.89 33.18 L4.73 32.21 L4.72 23.6 L10.09 9.26 L10.53 8.4 L11.15 7.66 L11.72 7.21 L12.57 6.75 L13.26 6.54 L14.22 6.44 L28.02 6.45 L28.74 6.54 L29.21 6.67 L29.87 6.96 L30.48 7.35 L30.85 7.66 L31.33 8.21 L31.82 9.04 L37.28 23.6 L37.28 27.04 M4.72 23.6 L13.52 23.6 L16.6 28.88 L25.4 28.88 L28.48 23.6 L37.28 23.6"/><path d="M16.16 16.12 H25.84"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z"/><path class="ko i" d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28"/><path class="ko i" d="M16.16 16.12 H25.84"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z" fill="#F783AC" stroke="#F783AC"/><path d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28" fill="none" stroke="#fff"/><path d="M16.16 16.12 H25.84" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
