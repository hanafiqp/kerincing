// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hard-drive-off-simple",
  label: "Hard drive off simple",
  group: "Device actions",
  story: "Disk spins up, line strikes it out",
  color: "#A78BFA",
  accent: "#FF5263",
  body: "metal",
  size: 0.9,
  simple: "hard-drive-off",
  line: `<g data-part="base"><path class="s" d="M13.75 4.5 L36.25 4.51 L37.21 4.65 L38.14 4.98 L38.78 5.34 L39.54 5.96 L40.16 6.72 L40.62 7.59 L40.9 8.52 L40.99 9.25 L41 31.75"/><path class="s" d="M34.25 43.5 L11.75 43.49 L11.02 43.4 L10.09 43.12 L9.22 42.66 L8.46 42.04 L7.84 41.28 L7.48 40.64 L7.15 39.71 L7.01 38.75 L7 16.25"/><path d="M19.94 29.02 L19.08 28.53 L18.47 28.1 L17.55 27.28 L16.75 26.33 L15.98 25.06 M21.55 12.34 L23.01 12.05 L24.25 12 L24.99 12.05 L25.73 12.17 L26.92 12.49 L28.06 12.97 L29.13 13.6 L30.28 14.55 L31.1 15.47 L31.79 16.5 L32.34 17.61 L32.72 18.79 L32.95 20.01 L33 21.25 L32.95 21.99 L32.83 22.73"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path class="ko i" d="M33 21 A9 9 0 0 1 24 30 A9 9 0 0 1 15 21 A9 9 0 0 1 24 12 A9 9 0 0 1 33 21 Z"/><path class="gap i" d="M33 35.5 L24.5 21.5"/><path class="i" d="M33 35.5 L24.5 21.5"/><circle class="ko pt" cx="24.5" cy="21.5" r="1.9"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#A78BFA" stroke="#A78BFA"/><path d="M33 21 A9 9 0 0 1 24 30 A9 9 0 0 1 15 21 A9 9 0 0 1 24 12 A9 9 0 0 1 33 21 Z" fill="none" stroke="#fff"/><path d="M33 35.5 L24.5 21.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M33 35.5 L24.5 21.5" fill="none" stroke="#A78BFA"/><circle cx="24.5" cy="21.5" r="1.9" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "motor", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
