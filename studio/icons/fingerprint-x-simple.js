// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fingerprint-x-simple",
  label: "Fingerprint x simple",
  group: "Device actions",
  story: "Finger presses, x shakes no",
  color: "#14B8A6",
  body: "creature",
  size: 0.3,
  simple: "fingerprint-x",
  line: `<g data-part="base"><path class="liq" d="M21 19.2 L20.96 22.01 L20.82 24.7 L20.58 27.27 L20.25 29.73 L19.8 32.07 L19.3 34.1 L18.63 36.26 L17.92 38.12 M12.64 35.48 L13.01 34.08 L13.29 32.65 L13.5 31.18 L13.64 29.64 L13.77 26.03 L13.78 18.95 L13.93 17.72 L14.13 16.99 L14.39 16.29 L14.99 15.2 L15.43 14.6 L15.94 14.05 L16.5 13.56 L17.11 13.12 L18.21 12.54 L19.39 12.16 L20.63 11.99 L21.87 12.03 L23.09 12.29 L24.24 12.75 L24.89 13.12 L25.5 13.56 L26.4 14.41 L27.01 15.2 L27.5 16.07 L27.87 16.99 L28.15 18.21 L28.22 18.95 L28.21 21.16 L28.06 25.92 M6.48 29.32 L6.69 27.68 L6.83 25.61 L6.9 23.09 L6.92 18.95 L7.03 17.46 L7.29 15.98 L7.63 14.78 L8.08 13.61 L8.62 12.49 L9.55 11.01 L10.65 9.65 L11.73 8.6 L13.11 7.54 L14.62 6.65 L15.99 6.04 L17.66 5.52 L19.38 5.21 L21.12 5.12 L22.12 5.16 L23.12 5.28 L24.1 5.47 L25.06 5.72 L26.7 6.33 L28.26 7.13 L29.09 7.68 L29.89 8.28 L31.17 9.47 L32.3 10.8 L33.26 12.27 L34.02 13.84 L34.52 15.26 L34.9 16.96 L35.04 18.2 L35.08 19.73 L35.02 23.05 L34.87 26.01"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="base"><path class="i o" d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12"/><path class="i o" d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24"/><path class="i o" d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "query", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
