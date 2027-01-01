// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fingerprint-plus-simple",
  label: "Fingerprint plus simple",
  group: "Device actions",
  story: "Finger presses, plus spins in",
  color: "#14B8A6",
  body: "creature",
  size: 0.3,
  simple: "fingerprint-plus",
  line: `<g data-part="base"><path class="liq" d="M21 19.2 L20.96 22.01 L20.82 24.7 L20.58 27.27 L20.25 29.73 L19.8 32.07 L19.3 34.1 L18.63 36.26 L17.92 38.12 M12.64 35.48 L12.96 34.28 L13.26 32.86 L13.47 31.39 L13.62 29.87 L13.77 26.03 L13.78 18.95 L13.85 18.21 L13.99 17.47 L14.29 16.52 L14.61 15.84 L14.99 15.2 L15.6 14.41 L16.31 13.71 L16.9 13.26 L17.76 12.75 L18.67 12.36 L19.88 12.07 L21.12 11.98 L22.36 12.11 L23.09 12.29 L23.79 12.54 L24.89 13.12 L25.88 13.88 L26.72 14.8 L27.15 15.41 L27.5 16.07 L27.79 16.76 L28.01 17.47 L28.18 18.45 L28.22 19.2 L28.19 22.52 L28.09 25.41 L27.93 27.91 L27.69 30.31 M6.48 29.32 L6.69 27.68 L6.83 25.61 L6.9 23.09 L6.92 18.95 L7 17.7 L7.19 16.47 L7.48 15.26 L7.89 14.07 L8.28 13.16 L9.13 11.63 L10 10.41 L11 9.29 L12.11 8.28 L13.32 7.4 L14.84 6.54 L16.46 5.87 L17.9 5.47 L19.63 5.19 L20.63 5.12 L21.62 5.13 L23.36 5.32 L25.06 5.72 L26.7 6.33 L28.26 7.13 L29.09 7.68 L29.89 8.28 L31.17 9.47 L32.3 10.8 L33.13 12.05 L33.92 13.61 L34.52 15.26 L34.86 16.71 L35.04 18.2 L35.08 19.99 L35.02 23.05"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12"/><path class="i o" d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24"/><path class="i o" d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i o" d="M36.5 29.5 V43.5"/><path class="i o" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "query", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
