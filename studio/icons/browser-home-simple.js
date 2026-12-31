// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-home-simple",
  label: "Browser home simple",
  group: "World & web",
  story: "Window clicks, house hops",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-home",
  line: `<g data-part="window"><path class="s n" d="M22.5 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4.02 11.5 L4.33 10.05 L4.98 8.72 L5.59 7.94 L6.72 6.98 L8.05 6.33 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.41 6.51 L37.28 6.98 L38.06 7.59 L38.73 8.31 L39.28 9.14 L39.67 10.05 L39.92 11.01 L40 12 L40 23 L38.92 22.91 L37.88 22.57 L35.72 22.52 L34.65 22.72 L33.63 23.1 L32.71 23.75 L31.09 25.11 L28.98 27.12 L26.13 29.62 L23.87 31.82 L23.16 32.69 L22.7 33.69 L22.42 34.74 L22.22 35.83 L22.3 36.92 Z"/><path d="M22.5 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.59 36.06 L5.12 35.49 L4.72 34.86 L4.41 34.18 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.59 7.94 L6.12 7.42 L6.93 6.85 L7.82 6.41 L8.77 6.13 L9.75 6.01 L34.25 6.01 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.64 6.61 L37.28 6.98 L37.88 7.42 L38.24 7.76 L38.73 8.31 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.87 10.77 L39.98 11.5 L40 12 L40 23.25"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36"/><path d="M31 35 V44.4 H42 V35"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z"/><path class="gap i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="gap i" d="M31 35 V44.4 H42 V35"/><g data-part="mark"><path class="i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="i" d="M31 35 V44.4 H42 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#FF6FA5"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "knock", origin: "50% 100%", delay: 150}],
};
