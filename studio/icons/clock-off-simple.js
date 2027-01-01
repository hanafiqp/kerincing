// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-off-simple",
  label: "Clock off simple",
  group: "Basic places & time",
  story: "Hands jump, line strikes it out",
  color: "#2FA8F0",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "clock-off",
  line: `<path class="s" d="M31.95 41.25 L30.81 41.74 L29.4 42.22 L27.95 42.58 L26.48 42.84 L25.24 42.96 L23.75 43 L22.26 42.92 L20.78 42.73 L19.32 42.42 L17.89 41.99 L16.5 41.46 L15.15 40.81 L13.86 40.07 L12.63 39.22 L11.66 38.45 L10.56 37.44 L9.55 36.34 L8.78 35.37 L7.93 34.14 L7.19 32.85 L6.54 31.5 L6.01 30.11 L5.58 28.68 L5.27 27.22 L5.08 25.74 L5 24.25 L5.04 22.76 L5.16 21.52 L5.42 20.05 L5.78 18.6 L6.26 17.19 L6.75 16.05"/><path class="s" d="M16.05 6.75 L17.19 6.26 L18.6 5.78 L20.05 5.42 L21.52 5.16 L23.01 5.03 L24.5 5.01 L25.99 5.1 L27.46 5.32 L28.92 5.65 L30.34 6.09 L31.5 6.54 L32.85 7.19 L34.14 7.93 L35.17 8.63 L36.34 9.55 L37.44 10.56 L38.45 11.66 L39.37 12.83 L40.2 14.07 L40.81 15.15 L41.46 16.5 L41.99 17.89 L42.42 19.32 L42.68 20.54 L42.9 22.01 L42.99 23.5 L42.97 24.99 L42.84 26.48 L42.58 27.95 L42.22 29.4 L41.74 30.81 L41.25 31.95"/><g data-part="hands0"><path d="M29.5 11.5 V18.5 H36"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M43 24 A19 19 0 0 1 24 43 A19 19 0 0 1 5 24 A19 19 0 0 1 24 5 A19 19 0 0 1 43 24 Z"/><g data-part="hands0"><path class="ko i" d="M29.5 11.5 V18.5 H36"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M43 24 A19 19 0 0 1 24 43 A19 19 0 0 1 5 24 A19 19 0 0 1 24 5 A19 19 0 0 1 43 24 Z" fill="#2FA8F0" stroke="#2FA8F0"/><g data-part="hands0"><path d="M29.5 11.5 V18.5 H36" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [24, 24], style: "tick", step: 90, steps: 4, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
