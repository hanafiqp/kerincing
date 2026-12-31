// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stop-simple",
  label: "Stop simple",
  group: "Media controls",
  story: "Square thuds and shrinks to a halt",
  color: "#FF5A4E",
  simple: "stop",
  line: `<g data-part="square"><path class="s" d="M12.5 7.5 H35.5 A5 5 0 0 1 40.5 12.5 V35.5 A5 5 0 0 1 35.5 40.5 H12.5 A5 5 0 0 1 7.5 35.5 V12.5 A5 5 0 0 1 12.5 7.5 Z"/></g>`,
  glyph: `<g data-part="square"><path class="b" d="M12.5 7.5 H35.5 A5 5 0 0 1 40.5 12.5 V35.5 A5 5 0 0 1 35.5 40.5 H12.5 A5 5 0 0 1 7.5 35.5 V12.5 A5 5 0 0 1 12.5 7.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="square"><path d="M12.5 7.5 H35.5 A5 5 0 0 1 40.5 12.5 V35.5 A5 5 0 0 1 35.5 40.5 H12.5 A5 5 0 0 1 7.5 35.5 V12.5 A5 5 0 0 1 12.5 7.5 Z" fill="#FF5A4E" stroke="#FF5A4E"/></g></g></svg>`,
  parts: {square: null},
  motion: [{verb: "pop", sfx: "halt", part: "square", scale: 0.82, origin: "50% 100%", tone: "beat"}],
};
