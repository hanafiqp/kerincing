// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-warning-simple",
  label: "Coins stack warning simple",
  group: "Money states",
  story: "Coins stack, warning wobbles",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "metal",
  size: 0.2,
  simple: "coins-stack-warning",
  line: `<path class="s n" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><g data-part="base"><path class="s" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path d="M20.74 10.33 L21.29 9.22 L21.84 8.38 L22.47 7.61 L23.36 6.75 L24.15 6.14 L25.22 5.51 L26.36 5.02 L27.32 4.74 L28.3 4.57 L29.54 4.49 L30.53 4.54 L31.76 4.76 L32.94 5.13 L33.85 5.54 L34.92 6.18 L35.7 6.79 L36.59 7.66 L37.21 8.43 L37.75 9.27 L38.3 10.39 L38.69 11.57 L38.9 12.54 L39.01 13.78 L38.98 14.77 L38.79 16 L38.53 16.96 L38.06 18.12 L37.58 18.99 L36.86 20 L36.19 20.74 L35.45 21.4 L34.43 22.11"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path class="b" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><path class="ko i" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
