// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "session-timeout-simple",
  label: "Session timeout simple",
  group: "Access",
  story: "Clock ticks down, time is up",
  color: "#F0743E",
  accent: "#FFC93C",
  body: "ui",
  size: 0.9,
  simple: "session-timeout",
  line: `<g data-part="window"><path class="s n" d="M19 37.5 L9.5 37.5 L8.52 37.4 L7.59 37.12 L6.72 36.66 L5.63 35.67 L5.09 34.86 L4.6 33.48 L4.5 32.5 L4.5 9.5 L4.6 8.52 L5.09 7.14 L5.63 6.33 L6.33 5.63 L7.14 5.09 L8.05 4.72 L9.5 4.5 L35.99 4.52 L37.41 4.88 L38.28 5.34 L39.04 5.96 L39.91 7.14 L40.4 8.52 L40.5 9.5 L40.5 20 L39.11 19.91 L37.84 19.57 L36.54 19.34 L35.23 19.22 L33.91 19.21 L32.6 19.32 L31.3 19.54 L30.02 19.87 L28.78 20.31 L27.58 20.85 L26.43 21.5 L25.34 22.24 L24.32 23.08 L23.38 24 L22.51 24.99 L21.74 26.06 L21.06 27.19 L20.48 28.37 L20.01 29.6 L19.64 30.87 L19.38 32.16 L19.23 33.47 L19.2 34.79 L19.28 36.1 Z"/><path d="M19.25 37.5 L9.5 37.5 L8.52 37.4 L7.82 37.21 L7.36 37.02 L6.72 36.66 L6.33 36.37 L5.8 35.86 L5.48 35.48 L5.21 35.07 L4.88 34.41 L4.6 33.48 L4.5 32.5 L4.51 9.25 L4.6 8.52 L4.72 8.05 L5.09 7.14 L5.63 6.33 L6.33 5.63 L7.14 5.09 L7.82 4.79 L8.77 4.55 L9.5 4.5 L35.5 4.5 L36.48 4.6 L37.41 4.88 L38.07 5.21 L38.48 5.48 L39.04 5.96 L39.37 6.33 L39.66 6.72 L40.02 7.36 L40.21 7.82 L40.4 8.52 L40.5 9.5 L40.5 20.25"/><path d="M4.5 14.5 H40.5"/></g><g data-part="clock"><path d="M43.5 34.5 A9 9 0 0 1 34.5 43.5 A9 9 0 0 1 25.5 34.5 A9 9 0 0 1 34.5 25.5 A9 9 0 0 1 43.5 34.5 Z"/><g data-part="hand"><path d="M34.5 30.2 V34.9 L37.6 37"/></g></g>`,
  glyph: `<g data-part="window"><path class="b" d="M9.5 4.5 H35.5 A5 5 0 0 1 40.5 9.5 V32.5 A5 5 0 0 1 35.5 37.5 H9.5 A5 5 0 0 1 4.5 32.5 V9.5 A5 5 0 0 1 9.5 4.5 Z"/><path class="ko i" d="M4.5 14.5 H40.5"/></g><path class="gap b" d="M43.5 34.5 A9 9 0 0 1 34.5 43.5 A9 9 0 0 1 25.5 34.5 A9 9 0 0 1 34.5 25.5 A9 9 0 0 1 43.5 34.5 Z"/><path class="gap i" d="M34.5 30.2 V34.9 L37.6 37"/><g data-part="clock"><path class="i" d="M43.5 34.5 A9 9 0 0 1 34.5 43.5 A9 9 0 0 1 25.5 34.5 A9 9 0 0 1 34.5 25.5 A9 9 0 0 1 43.5 34.5 Z"/><g data-part="hand"><path class="i" d="M34.5 30.2 V34.9 L37.6 37"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M9.5 4.5 H35.5 A5 5 0 0 1 40.5 9.5 V32.5 A5 5 0 0 1 35.5 37.5 H9.5 A5 5 0 0 1 4.5 32.5 V9.5 A5 5 0 0 1 9.5 4.5 Z" fill="#F0743E" stroke="#F0743E"/><path d="M4.5 14.5 H40.5" fill="none" stroke="#fff"/></g><path d="M43.5 34.5 A9 9 0 0 1 34.5 43.5 A9 9 0 0 1 25.5 34.5 A9 9 0 0 1 34.5 25.5 A9 9 0 0 1 43.5 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M34.5 30.2 V34.9 L37.6 37" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="clock"><path d="M43.5 34.5 A9 9 0 0 1 34.5 43.5 A9 9 0 0 1 25.5 34.5 A9 9 0 0 1 34.5 25.5 A9 9 0 0 1 43.5 34.5 Z" fill="none" stroke="#F0743E"/><g data-part="hand"><path d="M34.5 30.2 V34.9 L37.6 37" fill="none" stroke="#F0743E"/></g></g></g></svg>`,
  parts: {window: null, clock: null, hand: "clock"},
  motion: [{verb: "spin", part: "hand", pivot: [34.5, 34.9], turns: 1, duration: 700, sfx: "alert"}, {verb: "pop", part: "clock", scale: 1.15, tone: "none", delay: 500}],
};
