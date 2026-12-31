// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mouse-x-simple",
  label: "Mouse x simple",
  group: "Device actions",
  story: "Mouse clicks, x shakes no",
  color: "#4ADBA6",
  accent: "#FF5263",
  body: "plastic",
  size: 0.5,
  simple: "mouse-x",
  line: `<g data-part="base"><path class="s n" d="M25.46 39.62 L24.57 40.05 L23.18 40.55 L21.23 40.93 L19.26 40.98 L18.27 40.87 L16.82 40.55 L15.43 40.05 L14.54 39.62 L13.69 39.11 L12.5 38.22 L11.44 37.18 L10.81 36.42 L9.76 34.74 L9.35 33.84 L8.88 32.44 L8.54 30.49 L8.51 16.01 L8.67 14.56 L9 13.13 L9.52 11.76 L10.47 10.06 L11.37 8.9 L12.4 7.87 L13.56 6.97 L14.82 6.23 L16.17 5.66 L17.58 5.26 L19.02 5.04 L20.49 5.01 L21.94 5.17 L23.37 5.5 L24.74 6.02 L26.03 6.71 L27.22 7.55 L28.3 8.54 L29.25 9.66 L30.04 10.89 L30.48 11.76 L31 13.13 L31.24 14.08 L31.46 15.52 L31.5 25 L30.79 25.2 L30 25.29 L29.26 25.52 L27.28 26.71 L26.74 27.26 L25.54 29.23 L25.31 29.97 L25.17 31.54 L25.17 32.3 L25.33 33.08 L25.97 34.58 L26.36 35.25 L27.45 36.46 L27.55 36.98 L26.45 38.17 L25.95 38.86 Z"/><path d="M25.39 39.66 L24.49 40.09 L23.32 40.51 L22.35 40.76 L21.12 40.95 L20.12 41 L18.88 40.95 L17.89 40.81 L16.68 40.51 L15.51 40.09 L14.61 39.66 L13.75 39.16 L12.75 38.42 L11.82 37.59 L11.16 36.85 L10.55 36.06 L10.02 35.21 L9.36 33.87 L8.89 32.46 L8.6 30.99 L8.5 29.75 L8.51 16.01 L8.6 15.02 L8.77 14.04 L9.02 13.09 L9.35 12.16 L9.88 11.04 L10.52 9.98 L11.28 9 L12.13 8.11 L13.08 7.31 L14.11 6.62 L15.2 6.05 L16.35 5.59 L17.54 5.27 L18.52 5.1 L19.75 5 L20.99 5.04 L22.21 5.21 L23.41 5.52 L24.57 5.95 L25.68 6.5 L26.52 7.02 L27.5 7.78 L28.39 8.63 L29.03 9.39 L29.61 10.19 L30.12 11.04 L30.65 12.16 L30.98 13.09 L31.33 14.53 L31.49 16.01 L31.5 25 M20 12.5 L20 18"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z"/><path class="ko i" d="M20 12.5 V18"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z" fill="#4ADBA6" stroke="#4ADBA6"/><path d="M20 12.5 V18" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
