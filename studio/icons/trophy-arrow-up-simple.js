// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trophy-arrow-up-simple",
  label: "Trophy arrow up simple",
  group: "Goals & flags",
  story: "Cup is raised, arrow darts",
  color: "#FFC233",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "trophy-arrow-up",
  line: `<g data-part="base"><path class="s" d="M12.2 5.12 L29.8 5.12 L29.8 16.12 L29.77 16.87 L29.63 17.85 L29.45 18.58 L29.21 19.29 L28.91 19.97 L28.56 20.63 L28.15 21.25 L27.69 21.84 L27 22.56 L26.43 23.04 L25.82 23.48 L24.96 23.98 L24.28 24.29 L23.34 24.6 L22.61 24.77 L21.87 24.88 L21.12 24.92 L20.13 24.88 L19.15 24.72 L18.42 24.53 L17.72 24.29 L16.82 23.86 L15.97 23.34 L15.38 22.89 L14.82 22.39 L14.15 21.65 L13.44 20.63 L12.88 19.52 L12.48 18.34 L12.26 17.11 L12.2 16.12 L12.2 5.12 Z"/><path d="M12.2 9.08 L4.72 9.08 L4.74 11.78 L4.92 13.01 L5.22 13.97 L5.52 14.65 L5.9 15.3 L6.33 15.92 L6.82 16.48 L7.56 17.15 L8.18 17.58 L9.05 18.07 L9.75 18.35 L10.47 18.56 L11.45 18.72 L12.2 18.76 M29.8 9.08 L37.28 9.08 L37.26 11.78 L37.08 13.01 L36.78 13.97 L36.48 14.65 L36.1 15.3 L35.67 15.92 L35.18 16.48 L34.44 17.15 L33.82 17.58 L32.95 18.07 L32.02 18.42 L31.29 18.61 L30.55 18.72 L29.8 18.76 M21 24.92 L21 37.68 M12.64 37.68 L24.37 37.68"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 V16.12 A8.8 8.8 0 0 1 12.2 16.12 Z"/><path class="i" d="M12.2 9.08 H4.72 V11.28 A7.48 7.48 0 0 0 12.2 18.76"/><path class="i" d="M29.8 9.08 H37.28 V11.28 A7.48 7.48 0 0 1 29.8 18.76"/><path class="i" d="M21 24.92 V37.68"/><path class="i" d="M12.64 37.68 H29.36"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 V16.12 A8.8 8.8 0 0 1 12.2 16.12 Z" fill="#FFC233" stroke="#FFC233"/><path d="M12.2 9.08 H4.72 V11.28 A7.48 7.48 0 0 0 12.2 18.76" fill="none" stroke="#FFC233"/><path d="M29.8 9.08 H37.28 V11.28 A7.48 7.48 0 0 1 29.8 18.76" fill="none" stroke="#FFC233"/><path d="M21 24.92 V37.68" fill="none" stroke="#FFC233"/><path d="M12.64 37.68 H29.36" fill="none" stroke="#FFC233"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, sfx: "brass", part: "base"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
