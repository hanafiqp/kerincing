// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-clock-simple",
  label: "Lock clock simple",
  group: "Access",
  story: "Shackle springs, hands tick",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-clock",
  line: `<g data-part="bow"><path class="s n" d="M20.5 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.99 39.34 L6.36 38.65 L5.72 37.39 L5.5 36 L5.52 22.53 L5.89 21.17 L6.36 20.35 L6.99 19.66 L7.75 19.1 L8.61 18.72 L10 18.5 L32 18.5 L33.39 18.72 L34.65 19.36 L33.49 19.78 L32.33 19.94 L30.07 20.52 L27.92 21.44 L25.94 22.67 L25.02 23.4 L24.16 24.2 L22.65 25.97 L21.42 27.96 L20.92 29.02 L20.5 30.11 L19.93 32.37 L19.7 34.7 L19.72 35.87 L20.04 38.18 L20.32 39.32 Z"/><path d="M20.5 40.5 L10 40.5 L9.27 40.44 L8.56 40.26 L7.68 39.86 L6.91 39.27 L6.28 38.53 L5.92 37.89 L5.74 37.44 L5.56 36.73 L5.5 36 L5.51 22.76 L5.56 22.27 L5.74 21.56 L6.02 20.89 L6.28 20.47 L6.91 19.73 L7.68 19.14 L8.56 18.74 L9.27 18.56 L9.76 18.51 L32.24 18.51 L32.97 18.61 L33.67 18.82 L34.32 19.14 L34.91 19.57"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#F43F5E"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#F43F5E"/></g></g></g></svg>`,
  parts: {bow: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "spin", part: "hands", pivot: [24.9, 33.9], style: "tick", step: 90, steps: 4, delay: 50}],
};
