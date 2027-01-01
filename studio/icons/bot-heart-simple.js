// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-heart-simple",
  label: "Bot heart simple",
  group: "Device states",
  story: "Robot nods, heart beats",
  color: "#2FA8F0",
  accent: "#FF5C93",
  body: "metal",
  size: 0.6,
  simple: "bot-heart",
  line: `<g data-part="base"><path class="s n" d="M22.73 37.24 L10.39 37.22 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.67 35.14 L5.96 33.87 L5.69 32.93 L5.6 31.96 L5.6 18.76 L5.69 17.79 L5.96 16.85 L6.67 15.58 L7.7 14.55 L8.97 13.84 L10.39 13.5 L31.61 13.5 L32.56 13.68 L33.47 14.03 L34.3 14.55 L35.02 15.2 L35.61 15.98 L36.04 16.85 L36.38 18.27 L36.4 25.12 L34.02 24.86 L31.54 25.07 L29.11 25.85 L28.34 26.24 L26.94 27.26 L25.67 28.44 L25.13 29.12 L24.62 29.84 L23.85 31.39 L23.58 32.22 L23.21 33.9 L23.11 34.74 L23.05 36.42 Z"/><path d="M23.12 37.24 L10.88 37.24 L10.15 37.19 L9.67 37.1 L8.97 36.88 L8.1 36.45 L7.32 35.86 L6.98 35.52 L6.52 34.94 L6.15 34.31 L5.87 33.64 L5.69 32.93 L5.61 32.2 L5.61 18.52 L5.74 17.55 L5.87 17.08 L6.15 16.41 L6.67 15.58 L7.32 14.86 L7.9 14.4 L8.75 13.93 L9.67 13.62 L10.64 13.49 L31.12 13.48 L31.85 13.53 L32.8 13.75 L33.47 14.03 L33.9 14.27 L34.49 14.7 L34.85 15.03 L35.33 15.58 L35.61 15.98 L35.95 16.63 L36.13 17.08 L36.31 17.79 L36.39 18.52 L36.4 24.99"/><path d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path d="M15.28 21.4 L15.28 23.6 M26.72 21.4 L26.72 23.6 M16.6 30.2 L24.18 30.2"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z"/><path class="i" d="M21 13.48 V7.76"/><circle class="pt" cx="21" cy="6" r="2.8"/><path class="ko i" d="M15.28 21.4 V23.6"/><path class="ko i" d="M26.72 21.4 V23.6"/><path class="ko i" d="M16.6 30.2 H25.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 13.48 H31.12 A5.28 5.28 0 0 1 36.4 18.76 V31.96 A5.28 5.28 0 0 1 31.12 37.24 H10.88 A5.28 5.28 0 0 1 5.6 31.96 V18.76 A5.28 5.28 0 0 1 10.88 13.48 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M21 13.48 V7.76" fill="none" stroke="#2FA8F0"/><circle cx="21" cy="6" r="2.8" fill="#2FA8F0"/><path d="M15.28 21.4 V23.6" fill="none" stroke="#fff"/><path d="M26.72 21.4 V23.6" fill="none" stroke="#fff"/><path d="M16.6 30.2 H25.4" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
