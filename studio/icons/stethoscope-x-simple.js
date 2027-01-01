// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stethoscope-x-simple",
  label: "Stethoscope x simple",
  group: "Care actions",
  story: "Heart is heard, x shakes no",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "metal",
  size: 0.3,
  simple: "stethoscope-x",
  line: `<g data-part="base"><path class="s" d="M36.84 19.64 A4.4 4.4 0 0 1 32.44 24.04 A4.4 4.4 0 0 1 28.04 19.64 A4.4 4.4 0 0 1 32.44 15.24 A4.4 4.4 0 0 1 36.84 19.64 Z"/><path d="M9.12 6.44 L6.04 6.44 L6.04 16.37 L6.17 17.61 L6.39 18.58 L6.82 19.74 L7.16 20.41 L7.55 21.05 L7.99 21.65 L8.49 22.21 L9.41 23.04 L10.02 23.48 L10.66 23.86 L11.33 24.19 L12.03 24.46 L13.23 24.77 L13.97 24.88 L14.72 24.92 L15.46 24.9 L16.2 24.81 L17.42 24.53 L18.58 24.09 L19.24 23.74 L19.87 23.34 L20.46 22.89 L21.02 22.39 L21.53 21.84 L21.99 21.25 L22.4 20.63 L22.75 19.97 L23.22 18.82 L23.51 17.61 L23.64 16.37 L23.64 6.44 L20.56 6.44 M14.84 24.92 L14.85 28.94 L14.97 29.93 L15.19 30.9 L15.62 32.06 L16.08 32.95 L16.79 33.97 L17.64 34.88 L18.61 35.66 L19.68 36.3 L20.83 36.78 L22.03 37.09 L23.27 37.23 L24.51 37.2 L25.74 36.99 L26.45 36.78 L27.15 36.51"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M36.84 19.64 A4.4 4.4 0 0 1 32.44 24.04 A4.4 4.4 0 0 1 28.04 19.64 A4.4 4.4 0 0 1 32.44 15.24 A4.4 4.4 0 0 1 36.84 19.64 Z"/><path class="i" d="M9.12 6.44 H6.04 v9.68 a8.8 8.8 0 0 0 17.6 0 V6.44 h-3.08"/><path class="i" d="M14.84 24.92 v3.52 a8.8 8.8 0 0 0 17.6 0 v-3.96"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M36.84 19.64 A4.4 4.4 0 0 1 32.44 24.04 A4.4 4.4 0 0 1 28.04 19.64 A4.4 4.4 0 0 1 32.44 15.24 A4.4 4.4 0 0 1 36.84 19.64 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M9.12 6.44 H6.04 v9.68 a8.8 8.8 0 0 0 17.6 0 V6.44 h-3.08" fill="none" stroke="#8B5CF6"/><path d="M14.84 24.92 v3.52 a8.8 8.8 0 0 0 17.6 0 v-3.96" fill="none" stroke="#8B5CF6"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "heartbeat", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
