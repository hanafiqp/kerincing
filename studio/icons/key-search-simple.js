// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-search-simple",
  label: "Key search simple",
  group: "Locks & keys",
  story: "Key jingles, lens looks round",
  color: "#F97316",
  accent: "#46C8FF",
  body: "metal",
  size: 0.4,
  simple: "key-search",
  line: `<g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g>`,
  glyph: `<g data-part="mark"><path class="b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g><g data-part="base"><path class="i" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i" d="M19.24 22.98 L36.84 5.56"/><path class="i" d="M29.36 13.04 L35.08 18.76"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#46C8FF" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316"/></g></g></svg>`,
  parts: {mark: null, base: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
