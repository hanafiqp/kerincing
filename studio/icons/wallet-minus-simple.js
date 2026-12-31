// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-minus-simple",
  label: "Wallet minus simple",
  group: "Money actions",
  story: "Wallet flips, minus slides",
  color: "#2FA36B",
  accent: "#FF8F4A",
  body: "leather",
  size: 0.4,
  simple: "wallet-minus",
  line: `<g data-part="base"><path class="s n" d="M36.84 29.91 L36.81 16.96 L36.58 16.04 L36.14 15.19 L35.51 14.48 L34.72 13.93 L33.83 13.6 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L5.98 34.21 L6.93 35.26 L7.72 35.79 L9.06 36.27 L10 36.36 L22.93 36.36 L23.24 35.51 L23.43 34.67 L24.16 33.11 L25.25 31.78 L26.64 30.77 L28.33 30.22 L29.2 30.11 L34.29 30.17 L36.42 30.1 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.26 32.49 L5.46 33.2 L5.77 33.87 L6.17 34.48 L6.85 35.19 L7.65 35.75 L8.55 36.14 L9.51 36.34 L22.93 36.36 M36.84 29.91 L36.84 17.44 L36.81 16.94 L36.65 16.22 L36.46 15.75 L36.22 15.32 L35.77 14.73 L35.4 14.39 L35 14.1 L34.57 13.86 L34.1 13.67 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="pt" cx="28.92" cy="24.92" r="2.8"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
