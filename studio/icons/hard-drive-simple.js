// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hard-drive-simple",
  label: "Hard drive simple",
  group: "Devices",
  story: "Platter whirs, arm seeks with clicks",
  color: "#A78BFA",
  accent: "#FFC94D",
  simple: "hard-drive",
  line: `<path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path d="M22.03 29.78 L20.84 29.43 L19.72 28.92 L19.08 28.53 L18.47 28.1 L17.55 27.28 L16.75 26.33 L16.08 25.28 L15.57 24.16 L15.34 23.45 L15.17 22.73 L15.01 21.5 L15.03 20.26 L15.22 19.03 L15.41 18.31 L15.66 17.61 L15.97 16.94 L16.33 16.29 L17.05 15.28 L17.9 14.38 L18.47 13.9 L19.08 13.47 L20.16 12.86 L20.84 12.57 L21.55 12.34 L22.27 12.17 L23.01 12.05 L24.25 12 L24.99 12.05 L25.73 12.17 L26.92 12.49 L28.06 12.97 L29.13 13.6 L29.72 14.05 L30.28 14.55 L31.1 15.47 L31.79 16.5 L32.34 17.61 L32.72 18.79 L32.95 20.01 L33 21.25 L32.95 21.99 L32.83 22.73"/><g data-part="platter"><circle class="pt" cx="24.5" cy="21.5" r="1.9"/></g><g data-part="arm"><path d="M33 35.5 L24.5 21.5"/></g>`,
  glyph: `<path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path class="gap i" d="M33 35.5 L24.5 21.5"/><g data-part="platter"><circle class="ko pt" cx="24.5" cy="21.5" r="1.9"/></g><g data-part="arm"><path class="i" d="M33 35.5 L24.5 21.5"/></g><path class="ko i" d="M33 21 A9 9 0 0 1 24 30 A9 9 0 0 1 15 21 A9 9 0 0 1 24 12 A9 9 0 0 1 33 21 Z"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#A78BFA" stroke="#A78BFA"/><path d="M33 35.5 L24.5 21.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="platter"><circle cx="24.5" cy="21.5" r="1.9" fill="#fff"/></g><g data-part="arm"><path d="M33 35.5 L24.5 21.5" fill="none" stroke="#A78BFA"/></g><path d="M33 21 A9 9 0 0 1 24 30 A9 9 0 0 1 15 21 A9 9 0 0 1 24 12 A9 9 0 0 1 33 21 Z" fill="none" stroke="#fff"/></g></svg>`,
  parts: {platter: null, arm: null},
  motion: [{verb: "spin", part: "platter", pivot: [24.5, 21.5], turns: 2, duration: 1100}, {verb: "ring", part: "arm", pivot: [33, 35.5], style: "swing", amp: 6, cycles: 2, tone: "tick", delay: 200}],
};
