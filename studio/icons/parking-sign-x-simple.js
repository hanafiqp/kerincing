// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-x-simple",
  label: "Parking sign x simple",
  group: "Building actions",
  story: "Sign sways, x shakes no",
  color: "#4A90FF",
  accent: "#FF5263",
  body: "metal",
  size: 1.2,
  simple: "parking-sign-x",
  line: `<g data-part="base"><path class="s n" d="M25.25 29.76 L11.27 29.73 L10.31 29.51 L9.42 29.09 L8.65 28.47 L8.03 27.7 L7.61 26.81 L7.47 26.34 L7.36 25.36 L7.36 8.64 L7.47 7.66 L7.61 7.19 L8.03 6.3 L8.32 5.9 L9.02 5.2 L9.85 4.68 L10.78 4.35 L11.76 4.24 L30.73 4.27 L31.69 4.49 L32.15 4.68 L32.98 5.2 L33.68 5.9 L33.97 6.3 L34.39 7.19 L34.61 8.15 L34.64 8.64 L34.61 25.85 L32.87 25.29 L31.96 25.2 L30.55 25.21 L29.21 25.55 L28 26.2 L27.25 26.74 L26.61 27.39 L26.09 28.15 L25.54 29.42 Z"/><path d="M25.25 29.76 L11.27 29.73 L10.31 29.51 L9.42 29.09 L8.65 28.47 L8.03 27.7 L7.61 26.81 L7.47 26.34 L7.37 25.61 L7.39 8.15 L7.47 7.66 L7.69 6.96 L8.17 6.09 L8.65 5.53 L9.02 5.2 L9.42 4.91 L10.08 4.57 L10.78 4.35 L11.76 4.24 L30.49 4.25 L31.22 4.35 L31.92 4.57 L32.58 4.91 L33.17 5.36 L33.83 6.09 L34.2 6.73 L34.47 7.42 L34.63 8.39 L34.61 25.85"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/><path d="M21 29.76 V38.56"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z"/><path class="i" d="M21 29.76 V38.56"/><path class="ko i" d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M21 29.76 V38.56" fill="none" stroke="#4A90FF"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
