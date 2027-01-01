// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wallet-off-simple",
  label: "Wallet off simple",
  group: "Money actions",
  story: "Wallet flips, line strikes it out",
  color: "#2FA36B",
  accent: "#FF5263",
  body: "leather",
  size: 0.4,
  simple: "wallet-off",
  line: `<g data-part="base"><path class="s" d="M6 15.25 L6.02 35.99 L6.2 36.96 L6.54 37.89 L7.05 38.73 L7.7 39.48 L8.47 40.09 L9.34 40.56 L10.28 40.86 L11.25 40.99 L31.75 41"/><path d="M42 32.75 L41.97 19.01 L41.76 18.06 L41.48 17.39 L41.08 16.78 L40.59 16.23 L40.03 15.78 L39.39 15.42 L38.7 15.16 L37.74 15.01 L24.25 15"/><path d="M36 15 L35.99 12.26 L35.89 11.53 L35.68 10.83 L35.22 9.97 L34.59 9.23 L33.82 8.64 L33.17 8.32 L32.23 8.06 L31.5 8 L17.25 8"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6 13.5v22A5.5 5.5 0 0 0 11.5 41h26a4.5 4.5 0 0 0 4.5-4.5v-17a4.5 4.5 0 0 0-4.5-4.5h-26"/><path class="i" d="M36 15v-2.5A4.5 4.5 0 0 0 31.5 8h-20A5.5 5.5 0 0 0 6 13.5"/><circle class="ko pt" cx="33" cy="28" r="2.8"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6 13.5v22A5.5 5.5 0 0 0 11.5 41h26a4.5 4.5 0 0 0 4.5-4.5v-17a4.5 4.5 0 0 0-4.5-4.5h-26" fill="#2FA36B" stroke="#2FA36B"/><path d="M36 15v-2.5A4.5 4.5 0 0 0 31.5 8h-20A5.5 5.5 0 0 0 6 13.5" fill="none" stroke="#2FA36B"/><circle cx="33" cy="28" r="2.8" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
