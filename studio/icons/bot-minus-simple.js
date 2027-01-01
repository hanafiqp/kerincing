// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-minus-simple",
  label: "Bot minus simple",
  group: "Basic tools",
  story: "Head tilts, minus slides",
  color: "#2FA8F0",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "bot-minus",
  line: `<g data-part="bot"><path class="s n" d="M22.73 37.24 L10.39 37.22 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.6 18.76 L5.69 17.79 L6.15 16.41 L6.98 15.2 L8.1 14.27 L9.44 13.68 L10.88 13.48 L31.61 13.5 L32.56 13.68 L33.47 14.03 L34.3 14.55 L35.02 15.2 L35.61 15.98 L36.04 16.85 L36.38 18.27 L36.4 30 L35.58 30.17 L29.2 30.11 L28.33 30.23 L26.64 30.78 L25.25 31.78 L24.16 33.11 L23.43 34.67 L23.24 35.5 L23.2 36.36 Z"/><path d="M23.12 37.24 L10.88 37.24 L10.15 37.19 L9.67 37.1 L8.97 36.88 L8.1 36.45 L7.51 36.02 L7.15 35.69 L6.67 35.14 L6.39 34.74 L6.05 34.09 L5.8 33.4 L5.65 32.69 L5.61 32.2 L5.62 18.27 L5.74 17.55 L5.87 17.08 L6.15 16.41 L6.52 15.78 L6.98 15.2 L7.32 14.86 L7.7 14.55 L8.31 14.15 L8.97 13.84 L9.67 13.62 L10.15 13.53 L10.88 13.48 L31.36 13.49 L31.85 13.53 L32.56 13.68 L33.25 13.93 L33.69 14.15 L34.49 14.7 L35.02 15.2 L35.33 15.58 L35.73 16.19 L35.95 16.63 L36.2 17.32 L36.31 17.79 L36.4 18.76 L36.4 29.97"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 V23.6 M26.72 21.4 V23.6 M16.6 30.2 H25.4"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [21, 37.2], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
