// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-shield-simple",
  label: "Wallet shield simple",
  group: "Card & cash",
  story: "Wallet flips, shield holds",
  color: "#2FA36B",
  accent: "#5B7CFF",
  body: "leather",
  size: 0.4,
  simple: "wallet-shield",
  line: `<g data-part="base"><path class="s n" d="M36.84 21.43 L36.84 17.44 L36.72 16.49 L36.58 16.04 L36.14 15.19 L35.51 14.48 L34.72 13.93 L33.83 13.6 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L6.26 34.59 L7.31 35.54 L8.6 36.15 L10 36.36 L22.43 36.36 L22.85 35.51 L22.82 31.89 L22.9 29.9 L23.1 28.91 L24.02 27.18 L24.64 26.41 L25.38 25.76 L27.08 24.77 L34.05 22.1 L35.89 21.71 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.22 32.25 L5.38 32.97 L5.65 33.65 L6.03 34.28 L6.49 34.85 L6.85 35.19 L7.65 35.75 L8.55 36.14 L9.51 36.34 L22.68 36.36 M36.84 21.43 L36.83 17.19 L36.77 16.7 L36.65 16.22 L36.35 15.53 L36.08 15.11 L35.77 14.73 L35.4 14.39 L35 14.1 L34.57 13.86 L34.1 13.67 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap b" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/><g data-part="mark"><path class="i" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};
