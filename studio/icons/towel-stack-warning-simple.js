// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-warning-simple",
  label: "Towel stack warning simple",
  group: "Laundry & cleaning actions",
  story: "Towels settle, warning wobbles",
  color: "#F06595",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.6,
  simple: "towel-stack-warning",
  line: `<g data-part="base"><path class="s n" d="M29.69 36.36 L10.82 36.34 L9.83 36.21 L8.87 35.95 L7.51 35.32 L6.68 34.75 L5.94 34.08 L5.3 33.32 L4.76 32.47 L4.18 31.1 L3.94 30.12 L3.84 29.13 L3.88 28.13 L4.04 27.15 L4.34 26.19 L4.76 25.29 L5.3 24.44 L5.94 23.68 L6.68 23.01 L7.51 22.44 L8.4 21.99 L9.34 21.67 L10.32 21.47 L11.32 21.4 L31.18 21.42 L32.66 21.67 L34.05 22.2 L32.06 23.67 L31.52 24.29 L31.02 24.93 L30.62 25.68 L30.34 26.52 L30.11 28.35 L30.1 30.72 L30.18 31.98 L30.11 32.94 L30.18 34.27 L30.12 35.37 L30.17 36.07 Z"/><path class="s" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path d="M30.68 21.4 L31.68 21.47 L32.41 21.6 L33.37 21.9 L34.05 22.2 M29.94 36.36 L10.82 36.34 L9.83 36.21 L8.63 35.86 L7.73 35.44 L6.68 34.75 L5.94 34.08 L5.15 33.11 L4.53 32.03 L4.11 30.86 L3.88 29.63 L3.84 28.63 L3.99 27.39 L4.25 26.43 L4.76 25.29 L5.3 24.44 L6.12 23.5 L6.88 22.86 L7.95 22.2 L9.1 21.74 L10.32 21.47 L11.32 21.4 M15.72 28.88 L29.97 28.88"/><path d="M15.72 13.92 H37.72"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4"/><path class="b" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path class="ko i" d="M15.72 28.88 H37.72"/><path class="ko i" d="M15.72 13.92 H37.72"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4" fill="#F06595" stroke="#F06595"/><path d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z" fill="#F06595" stroke="#F06595"/><path d="M15.72 28.88 H37.72" fill="none" stroke="#fff"/><path d="M15.72 13.92 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
