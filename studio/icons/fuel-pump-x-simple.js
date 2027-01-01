// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-x-simple",
  label: "Fuel pump x simple",
  group: "Stock & transport actions",
  story: "Pump runs, x shakes no",
  color: "#2DBE6C",
  accent: "#FF5263",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-x",
  line: `<g data-part="base"><path class="s n" d="M25.4 33.74 L25.4 37.68 L7.8 37.68 L7.83 8.6 L8.06 7.68 L8.25 7.24 L8.8 6.45 L9.51 5.82 L9.92 5.57 L10.81 5.24 L11.76 5.12 L21.92 5.15 L22.84 5.38 L23.69 5.82 L24.4 6.45 L24.95 7.24 L25.28 8.13 L25.4 9.08 L25.4 29.3 L25.28 30.42 L25.13 30.92 L25.19 31.49 L25.12 31.64 L25.25 32.39 L25.19 32.54 L25.38 33.25 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.92 8.1 L8.08 7.62 L8.29 7.17 L8.56 6.75 L8.87 6.37 L9.24 6.03 L9.64 5.74 L10.07 5.5 L10.78 5.24 L11.26 5.15 L11.76 5.12 L21.94 5.15 L22.42 5.24 L22.9 5.4 L23.56 5.74 L24.15 6.19 L24.49 6.56 L24.78 6.96 L25.02 7.39 L25.21 7.86 L25.37 8.58 L25.4 9.08 L25.4 29.47 M25.4 33.45 L25.4 37.68 M3.84 37.68 L26.63 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.84 23.17 L28.32 23.25 L28.78 23.39 L29.21 23.61 L29.78 24.06 L30.09 24.43 L30.45 25.06 M37.72 26.59 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
