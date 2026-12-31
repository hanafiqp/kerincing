// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-x-simple",
  label: "Megaphone x simple",
  group: "Calls & robots",
  story: "Horn squawks, x shakes no",
  color: "#FF5A5F",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "megaphone-x",
  line: `<g data-part="base"><path class="s n" d="M24.96 30.72 L14.84 25.36 L8.19 25.34 L6.77 25 L5.5 24.29 L4.78 23.64 L3.95 22.43 L3.6 21.52 L3.4 20.08 L3.6 18.64 L3.95 17.73 L4.78 16.52 L5.5 15.87 L6.77 15.16 L8.19 14.82 L14.84 14.8 L29.8 6.88 L29.8 25.31 L28.15 26.08 L27.69 26.47 L27.4 26.6 L26.54 27.47 L25.74 28.77 L25.57 29.37 L25.41 29.62 L25.22 30.53 Z"/><path d="M24.96 30.72 L14.84 25.36 L8.19 25.34 L7.45 25.22 L6.75 24.99 L6.08 24.67 L5.66 24.41 L5.27 24.11 L4.73 23.59 L4.15 22.79 L3.72 21.9 L3.52 21.19 L3.44 20.7 L3.41 19.71 L3.52 18.97 L3.64 18.5 L3.92 17.81 L4.15 17.37 L4.73 16.57 L5.27 16.05 L6.08 15.49 L6.98 15.08 L7.7 14.89 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 25.31"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [14, 32], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
