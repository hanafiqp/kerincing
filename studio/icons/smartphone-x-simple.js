// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-x-simple",
  label: "Smartphone x simple",
  group: "Basic devices",
  story: "Phone buzzes, x shakes no",
  color: "#0EA5E9",
  accent: "#FF5263",
  body: "plastic",
  size: 0.5,
  simple: "smartphone-x",
  line: `<g data-part="base"><path class="s n" d="M25.8 38.56 L15.72 38.56 L14.75 38.47 L13.37 38.01 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.53 8.55 L10.99 7.17 L11.51 6.34 L12.16 5.62 L13.37 4.79 L14.28 4.44 L15.23 4.26 L26.77 4.26 L28.19 4.6 L29.46 5.31 L30.49 6.34 L31.01 7.17 L31.47 8.55 L31.56 9.52 L31.56 24.87 L30.92 25.13 L28.81 25.71 L28.17 26.07 L27.02 26.96 L26.52 27.49 L25.76 28.74 L25.17 30.85 L25.17 32.32 L25.33 33.06 L25.54 33.77 L26.27 35.13 L26.7 35.73 L27.75 36.8 L26.61 37.88 Z"/><path d="M26.03 38.56 L15.72 38.56 L14.75 38.47 L14.28 38.36 L13.59 38.11 L13.15 37.89 L12.54 37.49 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.8 35.19 L10.58 34.49 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.53 8.55 L10.8 7.61 L11.11 6.95 L11.51 6.34 L11.99 5.79 L12.54 5.31 L13.15 4.91 L13.81 4.6 L14.51 4.38 L15.23 4.26 L26.77 4.26 L27.49 4.38 L28.19 4.6 L29.06 5.03 L29.65 5.46 L30.01 5.79 L30.49 6.34 L31.01 7.17 L31.36 8.08 L31.54 9.03 L31.56 24.87"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", style: "rattle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
