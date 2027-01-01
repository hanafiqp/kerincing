// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "archive-x-simple",
  label: "Archive x simple",
  group: "Basic documents",
  story: "Lid lifts, x shakes no",
  color: "#B07A4F",
  accent: "#FF5263",
  body: "paper",
  size: 1.4,
  simple: "archive-x",
  line: `<path class="s n" d="M34.64 25.55 L34.64 15.68 L7.36 15.68 L7.39 32.45 L7.47 32.94 L7.8 33.87 L8.32 34.7 L9.02 35.4 L9.85 35.92 L10.31 36.11 L10.78 36.25 L11.76 36.36 L27.24 36.36 L26.27 35.18 L25.88 34.52 L25.32 33.09 L25.16 32.34 L25.17 30.85 L25.33 30.14 L25.78 28.71 L26.15 28.07 L26.56 27.45 L27.07 26.91 L28.24 26.01 L29.61 25.41 L30.32 25.22 L31.83 25.15 L32.6 25.28 L34.04 25.68 Z"/><g data-part="lid"><path class="s" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><path d="M7.36 15.68 L7.37 32.21 L7.47 32.94 L7.8 33.87 L8.17 34.51 L8.65 35.07 L9.21 35.55 L10.08 36.03 L10.78 36.25 L11.51 36.35 L27.24 36.36 M34.64 25.79 L34.64 15.68 M16.6 23.6 L25.4 23.6"/><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="b" d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68"/><g data-part="lid"><path class="gap b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/><path class="b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><path class="ko i" d="M16.6 23.6 H25.4"/><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68" fill="#B07A4F" stroke="#B07A4F"/><g data-part="lid"><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#B07A4F" stroke="#B07A4F"/></g><path d="M16.6 23.6 H25.4" fill="none" stroke="#fff"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, material: "drawer", part: "lid", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
