// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-x-simple",
  label: "Fridge x simple",
  group: "Kitchen & dining actions",
  story: "Fridge hums, x shakes no",
  color: "#3FC1E3",
  accent: "#FF5263",
  body: "metal",
  size: 2.6,
  simple: "fridge-x",
  line: `<g data-part="base"><path class="s n" d="M25.95 38.56 L12.59 38.53 L12.1 38.45 L11.17 38.12 L10.34 37.6 L9.64 36.9 L9.12 36.07 L8.79 35.14 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.93 7.19 L9.35 6.3 L9.97 5.53 L10.34 5.2 L11.17 4.68 L12.1 4.35 L12.59 4.27 L28.92 4.24 L29.9 4.35 L30.83 4.68 L31.26 4.91 L31.66 5.2 L32.36 5.9 L32.88 6.73 L33.21 7.66 L33.32 8.64 L33.32 25.33 L32.54 25.19 L30.92 25.13 L28.64 25.83 L27.3 26.69 L26.74 27.25 L25.5 29.29 L25.16 30.86 L25.11 31.66 L25.37 33.27 L26.03 34.79 L26.53 35.49 L27.65 36.68 L26.71 37.84 Z"/><path d="M25.95 38.56 L12.59 38.53 L12.1 38.45 L11.4 38.23 L10.53 37.75 L9.8 37.09 L9.23 36.29 L8.93 35.61 L8.79 35.14 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.85 7.42 L9.23 6.51 L9.49 6.09 L9.97 5.53 L10.74 4.91 L11.63 4.49 L12.1 4.35 L12.83 4.25 L29.17 4.25 L29.9 4.35 L30.37 4.49 L31.05 4.79 L31.66 5.2 L32.2 5.71 L32.77 6.51 L33.15 7.42 L33.31 8.39 L33.32 25.24"/><path d="M8.68 16.56 H33.32 M15.28 9.96 V10.84 M15.28 23.16 V28.44"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z"/><path class="ko i" d="M8.68 16.56 H33.32"/><path class="ko i" d="M15.28 9.96 V10.84"/><path class="ko i" d="M15.28 23.16 V28.44"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M8.68 16.56 H33.32" fill="none" stroke="#fff"/><path d="M15.28 9.96 V10.84" fill="none" stroke="#fff"/><path d="M15.28 23.16 V28.44" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ice", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
