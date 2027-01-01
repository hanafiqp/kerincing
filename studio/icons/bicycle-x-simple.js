// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-x-simple",
  label: "Bicycle x simple",
  group: "Rides",
  story: "Bike rolls off, x shakes no",
  color: "#E14FA8",
  accent: "#FF5263",
  body: "metal",
  size: 1,
  simple: "bicycle-x",
  line: `<g data-part="base"><path class="s" d="M10 28 L16.6 16.56 L27.6 16.56 L21.44 28 L10 28 Z"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path d="M25.52 29.23 L25.4 28 L25.52 26.77 L25.86 25.59 L26.41 24.49 L27.16 23.51 L28.08 22.69 L29.14 22.05 L30.29 21.62 L31.51 21.42 L32.74 21.44 L33.47 21.57 L34.18 21.77 L35.3 22.28 L36.31 23 L37.16 23.88 L37.84 24.92 L38.31 26.05"/><path d="M31.05 24.9 L26.72 10.84 L31.12 10.84 M16.6 16.56 L15.28 11.72 M12.2 11.72 L18.36 11.72"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path class="i" d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path class="i" d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z"/><path class="i" d="M32 28 L26.72 10.84 h4.4"/><path class="i" d="M16.6 16.56 l-1.32 -4.84"/><path class="i" d="M12.2 11.72 h6.16"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M32 28 L26.72 10.84 h4.4" fill="none" stroke="#E14FA8"/><path d="M16.6 16.56 l-1.32 -4.84" fill="none" stroke="#E14FA8"/><path d="M12.2 11.72 h6.16" fill="none" stroke="#E14FA8"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
