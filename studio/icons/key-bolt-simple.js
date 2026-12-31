// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-bolt-simple",
  label: "Key bolt simple",
  group: "Locks & keys",
  story: "Key jingles, bolt zaps",
  color: "#F97316",
  body: "metal",
  size: 0.4,
  simple: "key-bolt",
  line: `<g data-part="base"><path class="liq" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="liq" d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i o" d="M19.24 22.98 L36.84 5.56"/><path class="i o" d="M29.36 13.04 L35.08 18.76"/></g><g data-part="mark"><path class="i o" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316" stroke-width="4.8"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#F97316" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
