// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-x-simple",
  label: "Users x simple",
  group: "User roles",
  story: "The team nods, x shakes no",
  color: "#12B5CB",
  accent: "#FF5263",
  body: "creature",
  size: 0.9,
  simple: "users-x",
  line: `<g data-part="base"><path class="s" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path d="M3.84 35.92 L3.88 34.93 L4.01 33.94 L4.21 32.97 L4.5 32.01 L4.87 31.09 L5.31 30.2 L5.69 29.55 L6.26 28.74 L6.89 27.97 L7.59 27.26 L8.34 26.61 L8.94 26.16 L9.78 25.63 L10.44 25.28 L11.35 24.87 L12.29 24.55 L13.01 24.35 L13.98 24.17 L14.97 24.06 L15.97 24.04 L16.96 24.11 L17.95 24.25 L18.67 24.41 L19.63 24.7 L20.32 24.97 L21.22 25.39 L22.09 25.89 L22.9 26.46 L23.67 27.09 L24.38 27.79 L25.03 28.54 L25.48 29.14"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z"/><path class="i" d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0"/><path class="i" d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11"/><path class="i" d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 14.36 A6.78 6.78 0 0 1 15.72 21.14 A6.78 6.78 0 0 1 8.94 14.36 A6.78 6.78 0 0 1 15.72 7.58 A6.78 6.78 0 0 1 22.5 14.36 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M3.84 35.92 a11.88 11.88 0 0 1 23.76 0" fill="none" stroke="#12B5CB"/><path d="M32.44 24.92 a11.88 11.88 0 0 1 5.72 11" fill="none" stroke="#12B5CB"/><path d="M27.6 7.94 a6.78 6.78 0 0 1 0 12.85" fill="none" stroke="#12B5CB"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
