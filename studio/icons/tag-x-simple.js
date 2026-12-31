// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-x-simple",
  label: "Tag x simple",
  group: "Basic shopping",
  story: "Tag swings, x shakes no",
  color: "#FFB020",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "tag-x",
  line: `<g data-part="base"><path class="s n" d="M26.1 35.66 L25.4 36.36 L24.63 36.96 L24.21 37.19 L23.29 37.51 L22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.24 36.36 L6.15 23.24 L5.62 22.41 L5.42 21.96 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.28 8.17 L5.63 7.32 L6.19 6.59 L6.92 6.03 L7.77 5.68 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L36.28 20.01 L36.56 20.41 L36.98 21.28 L37.19 22.23 L37.19 23.21 L36.98 24.16 L36.79 24.61 L36.28 25.43 L35.61 26.15 L35.03 26.19 L33.62 25.48 L32.89 25.28 L32.12 25.14 L30.6 25.18 L29.16 25.59 L27.86 26.33 L27.24 26.75 L26.71 27.29 L26.28 27.91 L25.55 29.21 L25.33 29.94 L25.11 31.43 L25.26 32.94 L25.8 34.4 L26.28 35.09 Z"/><path d="M26.28 35.48 L25.4 36.36 L24.84 36.83 L24.21 37.19 L23.29 37.51 L22.56 37.61 L21.59 37.56 L20.88 37.38 L20.01 36.96 L19.24 36.36 L6.48 23.6 L6 23.04 L5.62 22.41 L5.42 21.96 L5.28 21.49 L5.17 20.77 L5.16 9.08 L5.19 8.6 L5.36 7.9 L5.67 7.25 L6.11 6.68 L6.65 6.2 L7.28 5.85 L7.96 5.63 L8.68 5.56 L20.37 5.57 L21.33 5.75 L21.79 5.92 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.89 21.06 L37.11 21.75 L37.21 22.48 L37.16 23.45 L36.98 24.16 L36.56 25.03 L36.13 25.62 L35.43 26.33"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
