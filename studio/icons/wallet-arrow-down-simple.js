// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-arrow-down-simple",
  label: "Wallet arrow down simple",
  group: "Money actions",
  story: "Wallet flips, arrow darts",
  color: "#2FA36B",
  accent: "#FF8F4A",
  body: "leather",
  size: 0.4,
  simple: "wallet-arrow-down",
  line: `<g data-part="base"><path class="s n" d="M36.84 22.43 L36.84 17.44 L36.72 16.49 L36.39 15.6 L35.84 14.81 L35.13 14.18 L34.28 13.74 L33.36 13.51 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L6.26 34.59 L7.31 35.54 L8.6 36.15 L10 36.36 L23.93 36.36 L24.42 35.58 L24.68 34.83 L25.1 34.13 L25.55 33.48 L26.13 32.9 L27.36 31.94 L28.83 31.35 L29.65 31.22 L30.14 30.92 L30.14 28.4 L30.57 26.63 L30.96 25.83 L32.06 24.46 L33.46 23.4 L34.26 23.04 L35.96 22.66 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.26 32.49 L5.46 33.2 L5.77 33.87 L6.17 34.48 L6.85 35.19 L7.65 35.75 L8.55 36.14 L9.51 36.34 L24.18 36.36 M36.84 22.43 L36.84 17.44 L36.81 16.94 L36.65 16.22 L36.35 15.53 L36.08 15.11 L35.77 14.73 L35.4 14.39 L35 14.1 L34.57 13.86 L34.1 13.67 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="pt" cx="28.92" cy="24.92" r="2.8"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
