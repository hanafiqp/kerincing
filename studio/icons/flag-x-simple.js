// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-x-simple",
  label: "Flag x simple",
  group: "Basic places & time",
  story: "Flag waves, x shakes no",
  color: "#FF5263",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.2,
  simple: "flag-x",
  line: `<g data-part="cloth"><path class="s n" d="M27.93 26.02 L26.16 25.92 L23.99 25.42 L22.28 24.73 L20.12 23.55 L18.8 22.94 L17.04 22.38 L15.28 22.1 L13.52 22.1 L11.76 22.38 L10 22.94 L7.8 24.04 L7.8 7.32 L10 6.22 L10.88 5.9 L12.2 5.56 L13.52 5.38 L14.84 5.35 L15.72 5.42 L17.04 5.66 L19.24 6.4 L22.28 8.01 L23.56 8.56 L25.29 9.05 L26.6 9.25 L28.38 9.28 L30.68 8.95 L32.59 8.39 L35.08 7.32 L35.08 24.04 L32.59 25.11 L32.26 25.19 L31.66 25.11 L31.5 25.18 L30.89 25.14 L30.73 25.23 L30.32 25.22 L28.86 25.67 L28.56 25.89 Z"/><path d="M7.8 7.32 L8.69 6.82 L9.81 6.3 L10.71 5.96 L11.6 5.7 L12.5 5.5 L13.39 5.39 L14.29 5.34 L15.41 5.39 L16.3 5.5 L17.2 5.7 L18.76 6.21 L20.11 6.82 L22.28 8.01 L23.13 8.39 L23.99 8.7 L25.07 9 L25.94 9.17 L26.82 9.27 L27.71 9.3 L29.29 9.2 L30.22 9.05 L31.15 8.84 L33.08 8.21 L35.08 7.32 L35.08 24.04 L33.82 24.63 L32.59 25.11 M28.16 26.01 L27.26 26.01 L26.16 25.92 L25.29 25.77 L24.21 25.49 L23.35 25.2 L22.49 24.83 L19.88 23.43 L18.54 22.84 L16.97 22.36 L15.41 22.11 L14.51 22.06 L13.62 22.09 L12.5 22.22 L11.6 22.42 L10.48 22.76 L9.59 23.11 L8.69 23.54 L7.8 24.04"/></g><path d="M7.8 4.68 V38.12"/><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04"/></g><path class="i" d="M7.8 4.68 L7.8 7.67"/><path class="i" d="M7.8 24.15 L7.8 38.12"/><path class="ko i" d="M7.8 7.67 L7.8 24.15"/><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04" fill="#FF5263" stroke="#FF5263"/></g><path d="M7.8 4.68 L7.8 7.67" fill="none" stroke="#FF5263"/><path d="M7.8 24.15 L7.8 38.12" fill="none" stroke="#FF5263"/><path d="M7.8 7.67 L7.8 24.15" fill="none" stroke="#fff"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {cloth: null, mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [7.8, 16.1], amp: 7, cycles: 2, tone: "none", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
