// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-off-simple",
  label: "Trash off simple",
  group: "Basic tools",
  story: "Lid clangs, line strikes it out",
  color: "#FF8FB8",
  accent: "#FFC83D",
  body: "metal",
  size: 1.3,
  simple: "trash-off",
  line: `<path class="s" d="M11.07 20.19 L12.32 38.04 L12.45 38.76 L12.79 39.68 L13.3 40.51 L13.78 41.06 L14.34 41.53 L15.17 42.03 L16.09 42.35 L17.06 42.49 L30.94 42.49 L31.91 42.35 L32.83 42.03"/><g data-part="lid"><path d="M21.25 12 L41.5 12 M18 8.75 L18.01 8.25 L18.09 7.76 L18.25 7.29 L18.49 6.86 L18.79 6.47 L19.16 6.13 L19.57 5.86 L20.03 5.66 L20.51 5.54 L21 5.5 L27 5.5 L27.74 5.59 L28.43 5.86 L29.03 6.29 L29.51 6.86 L29.84 7.53 L29.96 8.01 L30 8.5 L30 12"/></g><path d="M36.44 27.13 L37.5 12 M20 29.25 L20 33"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="lid"><path class="i" d="M6.5 12 H41.5"/><path class="i" d="M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12"/></g><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g><path class="ko i" d="M20 21 V33"/><path class="ko i" d="M28 21 V33"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12" fill="#FF8FB8" stroke="#FF8FB8"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="lid"><path d="M6.5 12 H41.5" fill="none" stroke="#FF8FB8"/><path d="M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12" fill="none" stroke="#FF8FB8"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g><path d="M20 21 V33" fill="none" stroke="#fff"/><path d="M28 21 V33" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [41.5, 12], angle: 16, hold: 60, material: "hard", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
