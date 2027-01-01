// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-plus-simple",
  label: "Flag plus simple",
  group: "Basic places & time",
  story: "Flag waves, plus spins in",
  color: "#FF5263",
  accent: "#5B7CFF",
  body: "cloth",
  size: 1.2,
  simple: "flag-plus",
  line: `<g data-part="cloth"><path class="s n" d="M31.15 25.56 L29.29 25.92 L27.93 26.02 L26.6 25.97 L25.29 25.77 L23.99 25.42 L22.71 24.93 L19.68 23.33 L18.36 22.77 L17.04 22.38 L15.28 22.1 L13.52 22.1 L11.76 22.38 L10 22.94 L7.8 24.04 L7.8 7.32 L9.56 6.4 L11.32 5.77 L12.64 5.48 L14.4 5.34 L15.72 5.42 L17.04 5.66 L19.24 6.4 L22.28 8.01 L23.56 8.56 L25.29 9.05 L27.04 9.28 L28.84 9.25 L30.68 8.95 L32.59 8.39 L35.08 7.32 L35.08 23.06 L34.93 23.39 L34.38 23.47 L33.88 23.77 L33.52 23.85 L33.2 24.03 L32.91 24.32 L32.43 24.57 L32.17 24.88 L32.01 24.94 L31.65 25.42 Z"/><path d="M7.8 7.32 L8.69 6.82 L9.81 6.3 L10.71 5.96 L11.6 5.7 L12.5 5.5 L13.39 5.39 L14.29 5.34 L15.41 5.39 L16.3 5.5 L17.2 5.7 L18.76 6.21 L20.11 6.82 L22.28 8.01 L23.13 8.39 L23.99 8.7 L25.07 9 L25.94 9.17 L26.82 9.27 L27.71 9.3 L29.29 9.2 L30.22 9.05 L31.15 8.84 L33.08 8.21 L35.08 7.32 L35.08 23.04 M31.39 25.49 L29.75 25.85 L28.16 26.01 L26.82 25.99 L25.29 25.77 L24.21 25.49 L22.92 25.02 L21.85 24.52 L19.88 23.43 L18.32 22.76 L16.75 22.31 L15.18 22.09 L14.29 22.06 L13.39 22.11 L12.5 22.22 L11.38 22.47 L10.48 22.76 L9.59 23.11 L8.69 23.54 L7.8 24.04"/></g><path d="M7.8 4.68 V38.12"/><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04"/></g><path class="i" d="M7.8 4.68 L7.8 7.67"/><path class="i" d="M7.8 24.15 L7.8 38.12"/><path class="ko i" d="M7.8 7.67 L7.8 24.15"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04" fill="#FF5263" stroke="#FF5263"/></g><path d="M7.8 4.68 L7.8 7.67" fill="none" stroke="#FF5263"/><path d="M7.8 24.15 L7.8 38.12" fill="none" stroke="#FF5263"/><path d="M7.8 7.67 L7.8 24.15" fill="none" stroke="#fff"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {cloth: null, mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [7.8, 16.1], amp: 7, cycles: 2, tone: "none", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
