// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-x-simple",
  label: "Copy x simple",
  group: "Basic documents",
  story: "Pages shuffle, x shakes no",
  color: "#3D7BFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.8,
  simple: "copy-x",
  line: `<g data-part="copy"><path class="s n" d="M27.12 37.24 L19.24 37.24 L18.27 37.15 L17.33 36.88 L16.46 36.45 L15.34 35.52 L14.75 34.74 L14.32 33.87 L13.98 32.45 L13.96 19.64 L14.05 18.67 L14.32 17.73 L14.75 16.86 L15.34 16.08 L16.06 15.43 L16.89 14.91 L17.8 14.56 L18.75 14.38 L31.56 14.36 L33 14.56 L33.91 14.91 L35.12 15.74 L36.05 16.86 L36.48 17.73 L36.82 19.15 L36.84 27.52 L36.22 27.26 L35.51 26.53 L33.89 25.61 L32.09 25.15 L31.17 25.12 L30.28 25.24 L29.43 25.52 L28.6 25.86 L27.11 26.87 L26.49 27.52 L25.99 28.28 L25.62 29.11 L25.32 29.95 L25.17 30.85 L25.17 31.77 L25.25 32.67 L25.49 33.57 L25.89 34.43 L26.36 35.23 L27.65 36.62 Z"/><path d="M27.12 37.24 L19.24 37.24 L18.51 37.19 L18.03 37.1 L17.33 36.88 L16.89 36.69 L16.06 36.17 L15.34 35.52 L15.03 35.14 L14.63 34.53 L14.41 34.09 L14.16 33.4 L14.01 32.69 L13.97 32.2 L13.97 19.4 L14.1 18.43 L14.41 17.51 L14.88 16.66 L15.51 15.91 L16.26 15.28 L17.11 14.81 L18.03 14.5 L19 14.37 L31.8 14.37 L32.29 14.41 L33 14.56 L33.47 14.72 L34.13 15.03 L34.74 15.43 L35.12 15.74 L35.77 16.46 L36.29 17.29 L36.57 17.96 L36.7 18.43 L36.79 18.91 L36.84 19.64 L36.84 27.52"/></g><path d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52"/><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="copy"><path class="b" d="M19.24 14.36 H31.56 A5.28 5.28 0 0 1 36.84 19.64 V31.96 A5.28 5.28 0 0 1 31.56 37.24 H19.24 A5.28 5.28 0 0 1 13.96 31.96 V19.64 A5.28 5.28 0 0 1 19.24 14.36 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><path class="i" d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="copy"><path d="M19.24 14.36 H31.56 A5.28 5.28 0 0 1 36.84 19.64 V31.96 A5.28 5.28 0 0 1 31.56 37.24 H19.24 A5.28 5.28 0 0 1 13.96 31.96 V19.64 A5.28 5.28 0 0 1 19.24 14.36 Z" fill="#3D7BFF" stroke="#3D7BFF"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.04 14.36 v-3.52 a5.28 5.28 0 0 0 -5.28 -5.28 H10.44 a5.28 5.28 0 0 0 -5.28 5.28 v12.32 a5.28 5.28 0 0 0 5.28 5.28 h3.52" fill="none" stroke="#3D7BFF"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {copy: null, mark: null},
  motion: [{verb: "slide", by: [-3, -3], hold: 50, sfx: "touch", part: "copy"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
