// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-x-simple",
  label: "Iron x simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, x shakes no",
  color: "#3BA4F5",
  accent: "#FF5263",
  body: "metal",
  size: 0.6,
  simple: "iron-x",
  line: `<g data-part="base"><path class="s n" d="M25.24 34.16 L4.28 34.16 L4.41 32.66 L4.65 31.23 L5 29.88 L5.61 28.19 L6.19 27.02 L7.1 25.59 L7.89 24.61 L9.07 23.44 L10.04 22.65 L11.45 21.75 L12.98 21 L14.62 20.41 L16.82 19.9 L19.15 19.66 L33.32 19.64 L35.31 26.2 L34.75 26.03 L33.47 25.41 L32.13 25.14 L30.8 25.19 L28.83 25.69 L28.24 26.01 L27.17 26.81 L26.7 27.29 L26.33 27.85 L25.41 29.62 L25.25 30.28 L25.13 31.62 L25.18 32.3 L25.47 33.63 Z"/><path d="M25.49 34.16 L4.28 34.16 L4.44 32.4 L4.76 30.74 L5.22 29.19 L5.82 27.74 L6.55 26.41 L7.41 25.19 L8.38 24.08 L9.63 22.96 L10.3 22.46 L11.2 21.89 L12.14 21.38 L13.12 20.94 L14.15 20.56 L15.22 20.24 L17.25 19.84 L18.66 19.69 L19.87 19.64 L33.32 19.64 L35.34 26.3 M33.32 19.64 L31.56 12.07 L31.41 11.61 L31.22 11.18 L30.82 10.58 L30.33 10.06 L29.75 9.64 L28.87 9.25 L27.93 9.09 L14.84 9.08"/><circle class="pt" cx="24.08" cy="26.86" r="2.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z"/><path class="i" d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84"/><circle class="ko pt" cx="24.08" cy="26.86" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84" fill="none" stroke="#3BA4F5"/><circle cx="24.08" cy="26.86" r="2.4" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
