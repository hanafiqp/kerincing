// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "umbrella-heart-simple",
  label: "Umbrella heart simple",
  group: "Tool actions",
  story: "Rain drums on it, heart beats",
  color: "#F0508A",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.4,
  simple: "umbrella-heart",
  line: `<g data-part="base"><path class="s" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path class="i" d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z" fill="#F0508A" stroke="#F0508A"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16" fill="none" stroke="#F0508A"/></g><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#FFC83D" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rain", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
