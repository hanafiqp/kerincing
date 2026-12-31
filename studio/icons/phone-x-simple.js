// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-x-simple",
  label: "Phone x simple",
  group: "Communication",
  story: "Handset rattles, x shakes no",
  color: "#22C55E",
  accent: "#FF5263",
  body: "plastic",
  size: 0.7,
  simple: "phone-x",
  line: `<g data-part="handset"><path class="s n" d="M26.95 36.14 L24.24 35.42 L21.67 34.46 L19.25 33.27 L16.63 31.61 L14.56 29.96 L12.37 27.8 L10.69 25.74 L9.22 23.52 L8.14 21.54 L7.39 19.88 L6.74 18.15 L6.19 16.37 L5.64 14.05 L5.26 11.64 L5.16 10.16 L5.34 9.18 L5.77 8.28 L6.4 7.51 L7.21 6.93 L8.13 6.56 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L18.48 24.61 L20.34 26.19 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.24 25.15 L29.78 25.42 L29.22 25.54 L28.23 26.02 L27.33 26.66 L26.56 27.44 L25.68 28.84 L25.35 29.91 L25.15 32.1 L25.54 33.75 L26.03 34.78 L26.7 35.73 Z"/><path d="M26.95 36.14 L24.68 35.56 L22.51 34.8 L20.45 33.89 L18.29 32.71 L16.45 31.48 L14.56 29.96 L12.97 28.44 L11.37 26.62 L9.93 24.65 L8.66 22.54 L7.57 20.3 L6.74 18.15 L6.31 16.82 L5.95 15.45 L5.43 12.86 L5.15 10.41 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.77 8.28 L6.06 7.88 L6.4 7.51 L6.78 7.2 L7.21 6.93 L7.66 6.72 L8.13 6.56 L8.62 6.47 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.62 23.75 L18.48 24.61 L20.14 26.05 L21.13 26.76 L22.15 27.42 L24.08 28.44 L27.6 24.04 L30.31 25.18"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
