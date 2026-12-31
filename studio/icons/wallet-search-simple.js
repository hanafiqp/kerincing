// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-search-simple",
  label: "Wallet search simple",
  group: "Card & cash",
  story: "Wallet flips, lens looks round",
  color: "#2FA36B",
  accent: "#46C8FF",
  body: "leather",
  size: 0.4,
  simple: "wallet-search",
  line: `<g data-part="base"><path class="s n" d="M36.84 22.43 L36.84 17.44 L36.72 16.49 L36.39 15.6 L35.84 14.81 L35.13 14.18 L34.28 13.74 L33.36 13.51 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L6.26 34.59 L7.31 35.54 L8.6 36.15 L10 36.36 L22.43 36.36 L22.62 35.47 L22.53 33.66 L22.89 31.87 L23.38 30.09 L24.2 28.43 L25.86 26.17 L27.32 24.99 L28.85 23.93 L30.54 23.17 L31.44 22.93 L33.25 22.62 L34.15 22.55 L35.95 22.6 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.22 32.25 L5.38 32.97 L5.65 33.65 L6.03 34.28 L6.49 34.85 L6.85 35.19 L7.65 35.75 L8.55 36.14 L9.51 36.34 L22.43 36.36 M36.84 22.68 L36.84 17.44 L36.81 16.94 L36.65 16.22 L36.35 15.53 L36.08 15.11 L35.77 14.73 L35.4 14.39 L35 14.1 L34.57 13.86 L34.1 13.67 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
