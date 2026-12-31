// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-simple",
  label: "Graduation cap simple",
  group: "School & office",
  story: "Thrown in the air",
  color: "#5B6BB5",
  accent: "#FFBE2E",
  body: "cloth",
  size: 0.3,
  simple: "graduation-cap",
  line: `<g data-part="all"><path class="s" d="M24 10 4 19l20 9 20-9Z"/><path class="s" d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23"/><path d="M44 19v11"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M24 10 4 19l20 9 20-9Z"/><path class="gap b" d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23"/><path class="b" d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23"/><path class="i" d="M44 19v11"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M24 10 4 19l20 9 20-9Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M12 23v10c3.3 3.4 7.3 5 12 5s8.7-1.6 12-5V23" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M44 19v11" fill="none" stroke="#5B6BB5"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "slide", part: "all", by: [0, -5], hold: 50, sfx: "cheer"}],
};
