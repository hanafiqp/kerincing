// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-clock-simple",
  label: "Wallet clock simple",
  group: "Card & cash",
  story: "Wallet flips, hands tick",
  color: "#2FA36B",
  accent: "#B98CFF",
  body: "leather",
  size: 0.4,
  simple: "wallet-clock",
  line: `<g data-part="base"><path class="s n" d="M36.84 19.43 L36.81 16.96 L36.72 16.49 L36.39 15.6 L35.84 14.81 L35.13 14.18 L34.28 13.74 L33.83 13.6 L32.88 13.48 L10 13.48 L5.16 12.16 L5.16 31.52 L5.25 32.46 L5.73 33.8 L6.58 34.94 L7.72 35.79 L9.06 36.27 L10 36.36 L19.45 36.36 L19.7 35.25 L19.72 34.16 L20 32.01 L20.57 29.91 L21.44 27.92 L21.97 26.98 L23.24 25.21 L23.96 24.4 L25.58 22.95 L26.45 22.31 L27.38 21.73 L29.33 20.79 L30.35 20.42 L32.47 19.91 L33.54 19.77 L35.71 19.72 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.22 32.25 L5.38 32.97 L5.55 33.43 L5.89 34.08 L6.49 34.85 L7.24 35.49 L8.09 35.97 L8.55 36.14 L9.27 36.3 L10 36.36 L19.45 36.36 M36.84 19.68 L36.81 16.94 L36.72 16.46 L36.46 15.75 L36.22 15.32 L35.93 14.92 L35.4 14.39 L35 14.1 L34.57 13.86 L33.86 13.6 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
