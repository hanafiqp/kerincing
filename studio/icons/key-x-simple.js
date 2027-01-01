// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-x-simple",
  label: "Key x simple",
  group: "Basic tools",
  story: "Key jingles, x shakes no",
  color: "#F97316",
  body: "metal",
  size: 0.4,
  simple: "key-x",
  line: `<g data-part="base"><path class="liq" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="liq" d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i o" d="M19.24 22.98 L36.84 5.56"/><path class="i o" d="M29.36 13.04 L35.08 18.76"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316" stroke-width="4.8"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#F97316" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
