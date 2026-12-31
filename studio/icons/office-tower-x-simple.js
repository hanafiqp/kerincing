// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "office-tower-x-simple",
  label: "Office tower x simple",
  group: "Travel actions",
  story: "Lift dings, x shakes no",
  color: "#3BA7F0",
  accent: "#FF5263",
  body: "stone",
  size: 8,
  simple: "office-tower-x",
  line: `<g data-part="base"><path class="s n" d="M26.91 37.24 L8.68 37.24 L8.68 9.08 L8.8 8.17 L9.15 7.32 L9.71 6.59 L10.44 6.03 L11.29 5.68 L12.2 5.56 L29.8 5.56 L30.71 5.68 L31.56 6.03 L32.29 6.59 L32.85 7.32 L33.2 8.17 L33.32 9.08 L33.32 24.89 L32.74 25.23 L31.27 25.18 L30.52 25.23 L29.81 25.41 L29.1 25.63 L27.21 26.78 L26.69 27.31 L25.89 28.56 L25.55 29.21 L25.17 30.63 L25.14 32.13 L25.48 33.61 L25.82 34.33 L26.61 35.62 L27.75 36.72 Z"/><path d="M8.68 37.24 L8.69 8.84 L8.81 8.13 L8.97 7.68 L9.19 7.25 L9.47 6.86 L9.8 6.51 L10.17 6.2 L10.58 5.95 L11.25 5.69 L11.72 5.59 L12.2 5.56 L29.8 5.56 L30.28 5.59 L30.98 5.76 L31.63 6.07 L32.02 6.35 L32.53 6.86 L32.93 7.46 L33.19 8.13 L33.31 8.84 L33.32 25.28 M4.28 37.24 L26.99 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 37.24"/><circle class="pt" cx="16.6" cy="21.84" r="2.4"/><circle class="pt" cx="25.4" cy="21.84" r="2.4"/><circle class="pt" cx="16.6" cy="13.48" r="2.4"/><circle class="pt" cx="25.4" cy="13.48" r="2.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><circle class="ko pt" cx="16.6" cy="21.84" r="2.4"/><circle class="ko pt" cx="25.4" cy="21.84" r="2.4"/><circle class="ko pt" cx="16.6" cy="13.48" r="2.4"/><circle class="ko pt" cx="25.4" cy="13.48" r="2.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#3BA7F0"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><circle cx="16.6" cy="21.84" r="2.4" fill="#fff"/><circle cx="25.4" cy="21.84" r="2.4" fill="#fff"/><circle cx="16.6" cy="13.48" r="2.4" fill="#fff"/><circle cx="25.4" cy="13.48" r="2.4" fill="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "chop", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
