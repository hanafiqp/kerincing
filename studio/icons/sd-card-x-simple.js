// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sd-card-x-simple",
  label: "SD card x simple",
  group: "Device actions",
  story: "Card clicks in, x shakes no",
  color: "#4F7BFF",
  accent: "#FF5263",
  body: "plastic",
  size: 0.15,
  simple: "sd-card-x",
  line: `<g data-part="base"><path class="s n" d="M25 41 L11.52 40.97 L10.58 40.74 L9.73 40.29 L9.01 39.65 L8.46 38.86 L8.12 37.96 L8 37 L8 9.5 L8.12 8.54 L8.46 7.64 L9.01 6.85 L9.73 6.21 L10.58 5.76 L11.52 5.53 L25 5.5 L34 14.5 L34 25.5 L33.13 25.31 L31.29 25.18 L30.33 25.22 L29.46 25.51 L28.6 25.86 L27.08 26.91 L26 28.41 L25.55 29.21 L25.18 31.04 L25.28 32.9 L25.53 33.8 L25.95 34.67 L26.53 35.49 L27.26 36.22 L27.65 36.85 L26.36 38.27 L25.8 39.12 L25.51 39.98 Z"/><path d="M25 41 L11.52 40.97 L10.58 40.74 L9.73 40.29 L9.01 39.65 L8.46 38.86 L8.12 37.96 L8 37 L8 9.5 L8.07 8.78 L8.18 8.31 L8.58 7.43 L9.17 6.67 L9.93 6.08 L10.81 5.68 L11.52 5.53 L25 5.5 L34 14.5 L34 25.5 M16 13 L16 18.5 M23.5 13 L23.5 18.5"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z"/><path class="ko i" d="M16 13 V18.5"/><path class="ko i" d="M23.5 13 V18.5"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M16 13 V18.5" fill="none" stroke="#fff"/><path d="M23.5 13 V18.5" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
