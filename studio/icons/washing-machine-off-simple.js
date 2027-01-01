// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "washing-machine-off-simple",
  label: "Washing machine off simple",
  group: "Laundry & cleaning actions",
  story: "Drum turns, line strikes it out",
  color: "#4C6EF5",
  accent: "#FF5263",
  body: "metal",
  size: 2.4,
  simple: "washing-machine-off",
  line: `<g data-part="base"><path class="s" d="M14.25 5 L36.25 5.01 L37.21 5.15 L38.14 5.48 L38.78 5.84 L39.54 6.46 L40.16 7.22 L40.62 8.09 L40.9 9.02 L40.99 9.75 L41 31.75"/><path class="s" d="M33.75 43 L11.75 42.99 L11.02 42.9 L10.09 42.62 L9.22 42.16 L8.46 41.54 L7.84 40.78 L7.48 40.14 L7.15 39.21 L7.01 38.25 L7 16.25"/><path d="M26 12.5 H33"/><path d="M27.62 36.74 L26.92 37.01 L26.21 37.22 L24.99 37.45 L23.75 37.5 L23.01 37.45 L22.27 37.33 L21.08 37.01 L19.94 36.53 L19.29 36.17 L18.67 35.75 L17.72 34.95 L17.21 34.41 L16.75 33.83 L16.08 32.78 L15.57 31.66 L15.34 30.95 L15.17 30.23 L15.05 29.49 L15 28.75 L15.05 27.51 L15.28 26.29 L15.49 25.58 L15.76 24.88"/><path d="M15 28.5 L15.89 27.89 L16.53 27.52 L17.78 26.98"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12 5 H36 A5 5 0 0 1 41 10 V38 A5 5 0 0 1 36 43 H12 A5 5 0 0 1 7 38 V10 A5 5 0 0 1 12 5 Z"/><circle class="ko pt" cx="14.8" cy="12.5" r="2.4"/><path class="ko i" d="M26 12.5 H33"/><path class="ko i" d="M33 28.5 A9 9 0 0 1 24 37.5 A9 9 0 0 1 15 28.5 A9 9 0 0 1 24 19.5 A9 9 0 0 1 33 28.5 Z"/><path class="ko i" d="M15 28.5 C18.24 26.1 20.76 26.1 24 28.5 C27.24 30.9 29.76 30.9 33 28.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12 5 H36 A5 5 0 0 1 41 10 V38 A5 5 0 0 1 36 43 H12 A5 5 0 0 1 7 38 V10 A5 5 0 0 1 12 5 Z" fill="#4C6EF5" stroke="#4C6EF5"/><circle cx="14.8" cy="12.5" r="2.4" fill="#fff"/><path d="M26 12.5 H33" fill="none" stroke="#fff"/><path d="M33 28.5 A9 9 0 0 1 24 37.5 A9 9 0 0 1 15 28.5 A9 9 0 0 1 24 19.5 A9 9 0 0 1 33 28.5 Z" fill="none" stroke="#fff"/><path d="M15 28.5 C18.24 26.1 20.76 26.1 24 28.5 C27.24 30.9 29.76 30.9 33 28.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "motor", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
