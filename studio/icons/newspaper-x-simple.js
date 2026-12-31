// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-x-simple",
  label: "Newspaper x simple",
  group: "Orders & delivery",
  story: "Pages rustle, x shakes no",
  color: "#3F7BF2",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "newspaper-x",
  line: `<g data-part="base"><path class="s n" d="M29.8 24.98 L29.77 11.26 L29.53 10.37 L29.33 9.96 L28.77 9.23 L28.04 8.67 L27.19 8.32 L26.28 8.2 L9.56 8.2 L8.65 8.32 L7.8 8.67 L7.07 9.23 L6.51 9.96 L6.16 10.81 L6.04 11.72 L6.07 32.45 L6.29 33.41 L6.71 34.3 L7.33 35.07 L8.1 35.69 L8.53 35.92 L9.46 36.25 L10.44 36.36 L26.85 36.36 L26.98 35.97 L26.19 35.05 L25.67 34.05 L25.35 32.99 L25.14 31.86 L25.21 30.76 L25.38 29.65 L26.08 28.16 L26.73 27.26 L27.11 26.87 L27.52 26.49 L28 26.21 L29.48 25.49 Z"/><path d="M29.8 25.14 L29.8 11.72 L29.77 11.24 L29.6 10.54 L29.41 10.1 L29.16 9.69 L28.68 9.15 L28.11 8.71 L27.68 8.49 L27.23 8.33 L26.76 8.23 L26.28 8.2 L9.56 8.2 L9.08 8.23 L8.61 8.33 L8.16 8.49 L7.53 8.84 L7.16 9.15 L6.68 9.69 L6.43 10.1 L6.24 10.54 L6.11 11 L6.04 11.72 L6.05 32.21 L6.15 32.94 L6.29 33.41 L6.59 34.09 L7 34.7 L7.51 35.24 L8.31 35.81 L9.22 36.19 L10.19 36.35 L27.1 36.36 M29.8 17 L36.84 17 L36.84 27.4"/><path d="M13.08 16.12 h9.68 M13.08 22.72 h9.68 M13.08 29.32 h5.28"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88"/><path class="i" d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0"/><path class="ko i" d="M13.08 16.12 h9.68"/><path class="ko i" d="M13.08 22.72 h9.68"/><path class="ko i" d="M13.08 29.32 h5.28"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0" fill="none" stroke="#3F7BF2"/><path d="M13.08 16.12 h9.68" fill="none" stroke="#fff"/><path d="M13.08 22.72 h9.68" fill="none" stroke="#fff"/><path d="M13.08 29.32 h5.28" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
