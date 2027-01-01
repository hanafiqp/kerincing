// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-x-simple",
  label: "Table x simple",
  group: "Chart actions",
  story: "Rows line up, x shakes no",
  color: "#3B82F6",
  accent: "#FF5263",
  body: "ui",
  size: 0.6,
  simple: "table-x",
  line: `<g data-part="base"><path class="s n" d="M26.91 36.36 L8.19 36.33 L7.7 36.25 L6.77 35.92 L5.94 35.4 L5.24 34.7 L4.72 33.87 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.95 8.5 L5.57 7.73 L6.34 7.11 L7.23 6.69 L7.7 6.55 L8.68 6.44 L33.81 6.47 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.43 7.73 L37.05 8.5 L37.28 8.93 L37.61 9.86 L37.72 10.84 L37.72 26.56 L37.03 27.45 L36.42 27.46 L34.99 26.2 L34.17 25.75 L33.29 25.37 L31.51 25.18 L30.58 25.19 L29.68 25.37 L28.84 25.69 L27.34 26.66 L26.7 27.29 L25.72 28.79 L25.4 29.63 L25.11 31.42 L25.17 32.33 L25.66 34.1 L26.11 34.93 L26.71 35.69 Z"/><path d="M27.1 36.36 L8.43 36.35 L7.46 36.19 L6.55 35.81 L5.75 35.24 L5.09 34.51 L4.72 33.87 L4.53 33.41 L4.39 32.94 L4.29 32.21 L4.28 10.84 L4.39 9.86 L4.72 8.93 L5.09 8.29 L5.75 7.56 L6.34 7.11 L7 6.77 L7.94 6.5 L8.68 6.44 L33.32 6.44 L34.06 6.5 L34.54 6.61 L35.23 6.88 L35.66 7.11 L36.43 7.73 L37.05 8.5 L37.47 9.39 L37.69 10.35 L37.72 26.49"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 L27.74 26.24 M35.22 26.24 L37.72 26.24"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
