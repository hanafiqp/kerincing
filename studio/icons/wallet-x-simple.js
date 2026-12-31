// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-x-simple",
  label: "Wallet x simple",
  group: "Money actions",
  story: "Wallet flips, x shakes no",
  color: "#2FA36B",
  accent: "#FF5263",
  body: "leather",
  size: 0.4,
  simple: "wallet-x",
  line: `<g data-part="base"><path class="s n" d="M36.84 27.41 L36.81 16.96 L36.58 16.04 L36.14 15.19 L35.51 14.48 L34.72 13.93 L33.83 13.6 L32.88 13.48 L10 13.48 L5.16 12.16 L5.18 31.99 L5.53 33.37 L6.26 34.59 L7.31 35.54 L8.6 36.15 L10 36.36 L26.91 36.36 L26.7 35.73 L25.73 34.23 L25.43 33.42 L25.19 31.73 L25.17 30.85 L25.29 30 L25.56 29.19 L26.43 27.74 L26.93 27.05 L28.26 26 L29.05 25.66 L29.85 25.38 L31.55 25.16 L33.25 25.38 L34.07 25.67 L35.59 26.62 L36.26 27.26 Z"/><path d="M5.16 12.16 L5.17 31.77 L5.31 32.73 L5.55 33.43 L5.89 34.08 L6.49 34.85 L7.24 35.49 L7.87 35.87 L8.79 36.21 L9.75 36.35 L27.16 36.36 M36.84 27.41 L36.81 16.94 L36.65 16.22 L36.46 15.75 L36.22 15.32 L35.93 14.92 L35.59 14.55 L35.21 14.24 L34.79 13.97 L34.34 13.76 L33.86 13.6 L33.38 13.51 L32.88 13.48 L10 13.48"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="pt" cx="28.92" cy="24.92" r="2.8"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88"/><path class="i" d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16"/><circle class="ko pt" cx="28.92" cy="24.92" r="2.8"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 12.16 v19.36 A4.84 4.84 0 0 0 10 36.36 h22.88 a3.96 3.96 0 0 0 3.96 -3.96 v-14.96 a3.96 3.96 0 0 0 -3.96 -3.96 h-22.88" fill="#2FA36B" stroke="#2FA36B"/><path d="M31.56 13.48 v-2.2 A3.96 3.96 0 0 0 27.6 7.32 h-17.6 A4.84 4.84 0 0 0 5.16 12.16" fill="none" stroke="#2FA36B"/><circle cx="28.92" cy="24.92" r="2.8" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
