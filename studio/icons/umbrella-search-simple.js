// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "umbrella-search-simple",
  label: "Umbrella search simple",
  group: "Tool actions",
  story: "Rain drums on it, lens looks round",
  color: "#F0508A",
  accent: "#46C8FF",
  body: "cloth",
  size: 0.4,
  simple: "umbrella-search",
  line: `<g data-part="base"><path class="s" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z"/><path class="i" d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16"/></g><g data-part="mark"><path class="b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 22.28 C3.84 12.6 11.32 6 21 6 C30.68 6 38.16 12.6 38.16 22.28 C35.96 18.94 28.92 18.94 26.72 22.28 C24.52 18.94 17.48 18.94 15.28 22.28 C13.08 18.94 6.04 18.94 3.84 22.28 Z" fill="#F0508A" stroke="#F0508A"/><path d="M21 20.08 V34.16 A3.96 3.96 0 0 1 13.08 34.16" fill="none" stroke="#F0508A"/></g><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#46C8FF" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rain", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
