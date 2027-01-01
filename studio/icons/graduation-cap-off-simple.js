// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-off-simple",
  label: "Graduation cap off simple",
  group: "Money states",
  story: "Cap is thrown, line strikes it out",
  color: "#5B6BB5",
  accent: "#FF5263",
  body: "cloth",
  size: 0.2,
  simple: "graduation-cap-off",
  line: `<g data-part="base0"><path class="s" d="M33.09 23.91 L44 19 L24 10 L20.59 11.53"/><path class="s" d="M12 23 L12 33 L13.1 34.05 L14.66 35.25 L16.3 36.23 L18.02 36.99 L18.92 37.29 L20.08 37.59 L21.99 37.9 L22.99 37.97 L24.26 38 L25.51 37.94 L26.49 37.84 L28.39 37.48"/><path d="M8.09 17.16 L4 19 L14.68 23.81 M36 26.75 L36 23 M44 19 L44 30"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M24 10 4 19l20 9 20-9Z"/><path class="gap b" d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23"/><path class="b" d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23"/><path class="i" d="M44 19v11"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M24 10 4 19l20 9 20-9Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M44 19v11" fill="none" stroke="#5B6BB5"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.6], hold: 50, sfx: "cheer", part: "base0"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
