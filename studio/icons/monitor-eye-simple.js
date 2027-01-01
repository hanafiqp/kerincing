// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-eye-simple",
  label: "Monitor eye simple",
  group: "Screens",
  story: "Screen wakes, eye blinks",
  color: "#8B5CF6",
  accent: "#3F9BFF",
  body: "glass",
  size: 1.6,
  simple: "monitor-eye",
  line: `<g data-part="base"><path class="s n" d="M23.94 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L4.09 26.81 L3.95 26.34 L3.84 25.36 L3.87 9.91 L4.09 8.95 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 23.37 L37.51 23.54 L36.88 23.61 L35.63 23.53 L34.39 23.67 L33.16 23.94 L31.35 24.45 L29.08 25.58 L28 26.27 L26.99 27.06 L25.57 28.41 L24.67 29.4 Z"/><path d="M24.34 29.76 L7.75 29.73 L6.79 29.51 L6.11 29.21 L5.31 28.64 L4.8 28.1 L4.39 27.49 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.85 10.15 L4.01 9.18 L4.17 8.72 L4.51 8.06 L4.96 7.47 L5.31 7.12 L5.69 6.81 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.21 6.25 L35.89 6.55 L36.69 7.12 L37.35 7.85 L37.83 8.72 L38.05 9.42 L38.13 9.91 L38.16 23.37"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L21 36.8"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#3F9BFF"/><circle cx="36.5" cy="36.5" r="2.2" fill="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "view", delay: 150}],
};
