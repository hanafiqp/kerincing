// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-home-simple",
  label: "User home simple",
  group: "User roles",
  story: "Head turns, house hops",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-home",
  line: `<path class="s n" d="M23.5 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.46 36.78 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.47 32.47 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15 29.13 L16.9 28.76 L18.4 28.58 L21.56 28.52 L24.1 28.76 L26.45 29.25 L25.75 30.02 L24.48 31.14 L23.7 32.01 L22.98 32.97 L22.53 34.05 L22.27 35.2 L22.22 35.78 L22.3 36.95 L23.55 41.37 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.32 37.13 L6.01 35.61 L6.89 34.22 L7.95 32.97 L9.18 31.87 L10.58 30.91 L12.13 30.11 L13.17 29.69 L14.05 29.4 L15.9 28.93 L17.87 28.63 L19.96 28.51 L22.36 28.57 L24.38 28.8 L26.27 29.2"/><g data-part="mark"><path class="liq" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="liq" d="M31 35 V44.4 H42 V35"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z"/><path class="gap i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="gap i" d="M31 35 V44.4 H42 V35"/><g data-part="mark"><path class="i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="i" d="M31 35 V44.4 H42 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#FF8F4A"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150}],
};
