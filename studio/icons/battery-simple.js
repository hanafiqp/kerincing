// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-simple",
  label: "Battery simple",
  group: "Office & tech",
  story: "Pops",
  color: "#84CC16",
  simple: "battery",
  line: `<path class="s" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path d="M44.5 21 V27"/><g data-part="cell1"><path d="M12.5 21 V27"/></g><g data-part="cell2"><path d="M21.75 21 V27"/></g><g data-part="cell3"><path d="M31 21 V27"/></g>`,
  glyph: `<path class="b" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path class="i" d="M44.5 21 V27"/><g data-part="cell1"><path class="ko i" d="M12.5 21 V27"/></g><g data-part="cell2"><path class="ko i" d="M21.75 21 V27"/></g><g data-part="cell3"><path class="ko i" d="M31 21 V27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16" stroke="#84CC16"/><path d="M44.5 21 V27" fill="none" stroke="#84CC16"/><g data-part="cell1"><path d="M12.5 21 V27" fill="none" stroke="#fff"/></g><g data-part="cell2"><path d="M21.75 21 V27" fill="none" stroke="#fff"/></g><g data-part="cell3"><path d="M31 21 V27" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cell1: null, cell2: null, cell3: null},
  motion: [{verb: "pop", part: "cell1", scale: 1.4, origin: "50% 50%", delay: 0, tone: "none", sfx: "boot"}, {verb: "pop", part: "cell2", scale: 1.4, origin: "50% 50%", delay: 180, tone: "none", sfx: "none"}, {verb: "pop", part: "cell3", scale: 1.4, origin: "50% 50%", delay: 360, tone: "none", sfx: "none"}],
};
