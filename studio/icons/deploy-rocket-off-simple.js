// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-off-simple",
  label: "Deploy rocket off simple",
  group: "Everyday actions",
  story: "Rocket lifts, line strikes it out",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "metal",
  size: 3,
  simple: "deploy-rocket-off",
  line: `<g data-part="base"><path class="s" d="M19.4 10.09 L20.45 8.78 L21.46 7.7 L22.77 6.49 L24 5.5 L25.23 6.49 L26.54 7.7 L27.86 9.15 L29.13 10.87 L30.19 12.69 L31.04 14.59 L31.69 16.58 L32.15 18.64 L32.41 20.79 L32.5 23.25"/><path d="M23.75 33 L15.5 33 L15.5 24.75 M14.38 23.5 L6 31 L6 40 L15.5 33 M32.5 22.5 L42 31 L42 32.75"/><path d="M24 40 V43.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z"/><path class="i" d="M15.5 22.5 L6 31 V40 L15.5 33"/><path class="i" d="M32.5 22.5 L42 31 V40 L32.5 33"/><path class="i" d="M24 40 V43.5"/><circle class="ko pt" cx="24" cy="20" r="3"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M15.5 22.5 L6 31 V40 L15.5 33" fill="none" stroke="#FF6B5B"/><path d="M32.5 22.5 L42 31 V40 L32.5 33" fill="none" stroke="#FF6B5B"/><path d="M24 40 V43.5" fill="none" stroke="#FF6B5B"/><circle cx="24" cy="20" r="3" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [2, -2], hold: 50, sfx: "jet", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
