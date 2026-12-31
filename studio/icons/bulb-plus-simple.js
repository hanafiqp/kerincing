// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-plus-simple",
  label: "Bulb plus simple",
  group: "Basic tools",
  story: "Bulb swings, plus spins in",
  color: "#FFB81C",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.5,
  simple: "bulb-plus",
  line: `<g data-part="bulb"><path class="s" d="M15.28 29.76 L15.23 28.95 L15.08 28.19 L14.86 27.49 L14.47 26.67 L13.68 25.44 L11.53 22.76 L10.72 21.61 L10.01 20.33 L9.68 19.53 L9.48 18.88 L9.27 17.95 L9.17 17.2 L9.12 16.12 L9.16 15.13 L9.29 14.14 L9.49 13.17 L9.78 12.21 L10.05 11.52 L10.59 10.4 L11.24 9.34 L12.01 8.36 L12.69 7.63 L13.62 6.81 L14.63 6.09 L15.72 5.48 L16.63 5.07 L17.57 4.75 L18.77 4.45 L19.76 4.31 L21 4.24 L21.99 4.28 L23.23 4.45 L24.43 4.75 L25.6 5.17 L26.5 5.59 L27.57 6.22 L28.38 6.81 L29.31 7.63 L29.99 8.36 L30.76 9.34 L31.29 10.18 L31.85 11.29 L32.22 12.21 L32.57 13.41 L32.75 14.38 L32.87 15.62 L32.85 16.94 L32.73 17.95 L32.52 18.88 L32.16 19.94 L31.7 20.9 L31.06 21.95 L30.35 22.92 L28.43 25.29 L27.9 26.04 L27.53 26.67 L27.14 27.49 L26.92 28.19 L26.77 28.95 L26.72 29.76 L15.28 29.76 Z"/><path d="M17.48 37.68 L23.06 37.68"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
