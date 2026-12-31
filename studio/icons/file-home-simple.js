// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-home-simple",
  label: "File home simple",
  group: "File types & states",
  story: "Page lifts, house hops",
  color: "#4D8BF5",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "file-home",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L10.51 4.52 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.59 7.14 L6.1 8.52 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L23.5 41.5 L22.42 37.4 L22.3 36.33 L22.26 35.25 L22.51 34.19 L22.92 33.18 L24.15 31.4 L25.02 30.71 L32.13 24.15 L32.98 23.46 L33.93 22.94 L34.96 22.68 Z"/><path d="M36 22.25 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.84 6.72 L6.48 7.36 L6.22 8.05 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.64 40.2 L8.02 40.52 L8.64 40.91 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L23.5 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="liq" d="M31 35 V44.4 H42 V35"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z"/><path class="gap i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="gap i" d="M31 35 V44.4 H42 V35"/><g data-part="mark"><path class="i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="i" d="M31 35 V44.4 H42 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#FF8F4A"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150}],
};
