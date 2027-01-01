// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-check-simple",
  label: "Wallet check simple",
  group: "Money actions",
  story: "Wallet flips, check lands",
  color: "#2FA36B",
  accent: "#FFC83D",
  body: "leather",
  size: 0.4,
  simple: "wallet-check",
  line: `<g data-part="base"><path class="s n" d="M36.84 29.41 L36.81 16.96 L36.58 16.04 L36.14 15.19 L35.51 14.48 L34.72 13.93 L33.83 13.6 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L5.98 34.21 L6.93 35.26 L7.72 35.79 L9.06 36.27 L10 36.36 L22.93 36.36 L23.36 35.53 L23.56 34.72 L23.91 33.94 L24.4 33.23 L24.93 32.57 L25.59 32.01 L26.27 31.51 L27.05 31.12 L28.78 30.71 L29.63 30.63 L30.52 30.71 L31.45 30.94 L32.31 31.27 L33.17 31.76 L34.04 32.51 L34.36 32.45 L34.79 31.84 L36.38 30.05 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.26 32.49 L5.46 33.2 L5.77 33.87 L6.17 34.48 L6.85 35.19 L7.65 35.75 L8.55 36.14 L9.51 36.34 L22.93 36.36 M36.84 29.41 L36.81 16.94 L36.65 16.22 L36.46 15.75 L36.22 15.32 L35.77 14.73 L35.4 14.39 L35 14.1 L34.57 13.86 L34.1 13.67 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="pt" cx="28.92" cy="24.92" r="2.8"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
