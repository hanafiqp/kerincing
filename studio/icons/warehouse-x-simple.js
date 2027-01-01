// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-x-simple",
  label: "Warehouse x simple",
  group: "Building actions",
  story: "Shutter moves, x shakes no",
  color: "#7C8DB5",
  accent: "#FF5263",
  body: "metal",
  size: 7,
  simple: "warehouse-x",
  line: `<g data-part="base"><path class="s n" d="M26.22 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 25.92 L37.28 27.26 L36.59 27.55 L35 26.19 L34.06 25.67 L33.07 25.33 L32.06 25.16 L31.04 25.18 L30 25.29 L28.15 26.09 L27.32 26.67 L26.61 27.39 L26.02 28.23 L25.59 29.15 L25.32 30.14 L25.14 31.13 L25.22 32.18 L25.4 33.19 L25.75 34.17 L26.28 35.09 L26.88 35.92 L27.65 36.66 L27.17 37.36 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 26.27 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 24.99"/><path d="M11.76 30.72 L25 30.72"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
