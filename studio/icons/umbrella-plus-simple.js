// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "umbrella-plus-simple",
  label: "Umbrella plus simple",
  group: "Everyday actions",
  story: "Umbrella sways, plus spins in",
  color: "#F0508A",
  accent: "#5B7CFF",
  body: "cloth",
  size: 1.2,
  simple: "umbrella-plus",
  line: `<g data-part="base"><path class="s" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path class="i" d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z" fill="#F0508A" stroke="#F0508A"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16" fill="none" stroke="#F0508A"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 44], amp: 6, cycles: 1, tone: "none", sfx: "rain", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
