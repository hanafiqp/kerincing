// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-x-simple",
  label: "Plug x simple",
  group: "Hardware",
  story: "Plug pulls out, x shakes no",
  color: "#FFC233",
  accent: "#FF5263",
  body: "rubber",
  size: 0.7,
  simple: "plug-x",
  line: `<g data-part="base"><path class="s n" d="M24.84 30.21 L22.98 30.53 L21 30.64 L19.02 30.53 L17.16 30.21 L15.43 29.68 L13.86 28.96 L12.45 28.04 L11.22 26.93 L10.19 25.63 L9.54 24.55 L8.88 22.95 L8.53 21.64 L8.31 20.25 L8.25 19.27 L8.24 13.04 L33.76 13.04 L33.76 18.76 L33.69 20.25 L33.56 21.19 L33.25 22.53 L32.98 23.37 L32.46 24.55 L32.26 24.92 L31.98 25.2 L31.16 25.12 L29.62 25.4 L28.2 26.04 L27.61 26.54 L27.26 26.73 L26.71 27.28 L26.52 27.63 L26.02 28.23 L25.72 28.96 L25.51 29.27 L25.28 30.02 Z"/><path d="M14.84 4.68 L14.84 12.6 M27.16 4.68 L27.16 12.6 M25.07 30.16 L23.22 30.5 L21.25 30.64 L19.26 30.56 L17.38 30.26 L15.64 29.76 L14.83 29.44 L14.05 29.06 L13.31 28.63 L12.62 28.16 L11.97 27.64 L11.37 27.08 L10.43 25.97 L9.64 24.74 L9.02 23.37 L8.58 21.87 L8.34 20.49 L8.25 19.27 L8.24 13.04 L33.76 13.04 L33.76 19.01 L33.63 20.72 L33.42 21.87 L33.12 22.95 L32.73 23.97 L32.15 25.1 M21 30.64 L21 38.56"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z"/><path class="i" d="M14.84 4.68 V12.6"/><path class="i" d="M27.16 4.68 V12.6"/><path class="i" d="M21 30.64 V38.56"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14.84 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M27.16 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M21 30.64 V38.56" fill="none" stroke="#FFC233"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
