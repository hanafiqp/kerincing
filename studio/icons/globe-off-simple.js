// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "globe-off-simple",
  label: "Globe off simple",
  group: "Basic places & time",
  story: "Globe spins, line strikes it out",
  color: "#1FB5BA",
  accent: "#FF5263",
  body: "metal",
  size: 1.2,
  simple: "globe-off",
  line: `<path class="s" d="M31.23 40.48 L30.08 40.94 L28.66 41.39 L27.45 41.67 L25.98 41.89 L24.5 41.99 L23.26 41.98 L22.02 41.89 L20.55 41.67 L19.34 41.39 L18.16 41.02 L16.77 40.48 L15.65 39.95 L14.57 39.33 L13.34 38.5 L12.37 37.74 L11.27 36.73 L10.26 35.63 L9.5 34.66 L8.67 33.43 L8.05 32.35 L7.52 31.23 L6.98 29.84 L6.61 28.66 L6.29 27.21 L6.08 25.73 L6.01 24.5 L6.02 23.26 L6.14 21.77 L6.33 20.55 L6.61 19.34 L7.06 17.92 L7.52 16.77"/><path class="s" d="M16.77 7.52 L18.16 6.98 L19.34 6.61 L20.79 6.29 L22.02 6.11 L23.5 6.01 L24.74 6.02 L25.98 6.11 L27.45 6.33 L28.66 6.61 L30.08 7.06 L31.46 7.62 L32.57 8.17 L33.85 8.93 L34.86 9.64 L35.82 10.43 L36.73 11.27 L37.74 12.37 L38.5 13.34 L39.33 14.57 L39.95 15.65 L40.48 16.77 L40.94 17.92 L41.39 19.34 L41.67 20.55 L41.89 22.02 L41.98 23.26 L41.99 24.5 L41.89 25.98 L41.67 27.45 L41.39 28.66 L40.94 30.08 L40.48 31.23"/><path d="M6 24 L14.75 24 M33.25 24 L42 24"/><g data-part="land"><path d="M27.84 37.21 L26.76 38.8 L25.38 40.53 L24 42 L23.82 41.82 L22.3 40.15 L20.82 38.21 L19.67 36.39 L18.61 34.29 L17.83 32.32 L17.18 30.05 L16.78 27.94 L16.55 25.75 M20.16 10.79 L21.24 9.2 L22.62 7.47 L24 6 L24.18 6.18 L25.7 7.85 L27.04 9.59 L28.21 11.4 L29.3 13.5 L30.17 15.68 L30.76 17.72 L31.22 20.06 L31.45 22.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="land"><path class="ko i" d="M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6Z"/></g><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g><path class="ko i" d="M6 24h36"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z" fill="#1FB5BA" stroke="#1FB5BA"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="land"><path d="M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6Z" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g><path d="M6 24h36" fill="none" stroke="#fff"/></g></svg>`,
  parts: {land: null, mark: null},
  motion: [{verb: "spin", part: "land", pivot: [24, 20], turns: 1, dir: -1, duration: 600, sound: "whoosh", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
