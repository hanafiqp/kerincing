// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-x-simple",
  label: "Video x simple",
  group: "Basic devices",
  story: "Camera shuts, x shakes no",
  color: "#6366F1",
  accent: "#FF5263",
  body: "plastic",
  size: 0.9,
  simple: "video-x",
  line: `<g data-part="lens"><path class="s n" d="M25.11 32.4 L24.18 32.73 L23.2 32.84 L8.24 32.84 L7.26 32.73 L6.33 32.4 L5.9 32.17 L5.13 31.55 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.84 28.44 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.51 12.02 L5.13 11.25 L5.9 10.63 L6.33 10.4 L7.26 10.07 L8.24 9.96 L23.69 9.99 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.31 11.25 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 26.01 L27.38 26.62 L26.59 27.41 L26.48 27.69 L25.94 28.33 L25.69 28.83 L25.55 29.4 L25.4 29.63 L25.25 30.48 L25.13 31.87 L25.22 32.18 Z"/><path d="M25.11 32.4 L24.18 32.73 L23.2 32.84 L7.99 32.83 L7.26 32.73 L6.56 32.51 L5.9 32.17 L5.31 31.72 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.85 28.69 L3.84 14.36 L3.95 13.38 L4.17 12.68 L4.51 12.02 L4.8 11.62 L5.5 10.92 L6.11 10.51 L6.56 10.29 L7.26 10.07 L7.75 9.99 L23.45 9.97 L24.42 10.13 L25.33 10.51 L26.13 11.08 L26.79 11.81 L27.27 12.68 L27.54 13.62 L27.6 14.36 L27.6 26.22"/><path d="M27.6 18.76 L38.16 12.6 L38.16 26.23 M29.76 25.3 L27.6 24.04"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
