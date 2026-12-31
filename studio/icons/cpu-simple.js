// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cpu-simple",
  label: "CPU simple",
  group: "AI & hardware",
  story: "Chip clicks into place, die lights up",
  color: "#22B07D",
  body: "ceramic",
  size: 0.4,
  simple: "cpu",
  line: `<g data-part="chip"><path class="s" d="M15 11 H33 A4 4 0 0 1 37 15 V33 A4 4 0 0 1 33 37 H15 A4 4 0 0 1 11 33 V15 A4 4 0 0 1 15 11 Z"/><g data-part="glow"><path class="s lt" d="M20.5 19.5 H27.5 A1 1 0 0 1 28.5 20.5 V27.5 A1 1 0 0 1 27.5 28.5 H20.5 A1 1 0 0 1 19.5 27.5 V20.5 A1 1 0 0 1 20.5 19.5 Z"/></g><path d="M18 4.5 V11 M30 4.5 V11 M18 37 V43.5 M30 37 V43.5 M4.5 18 H11 M4.5 30 H11 M37 18 H43.5 M37 30 H43.5"/></g>`,
  glyph: `<g data-part="chip"><path class="b" d="M15 11 H33 A4 4 0 0 1 37 15 V33 A4 4 0 0 1 33 37 H15 A4 4 0 0 1 11 33 V15 A4 4 0 0 1 15 11 Z"/><path class="i" d="M18 4.5 V11"/><path class="i" d="M30 4.5 V11"/><path class="i" d="M18 37 V43.5"/><path class="i" d="M30 37 V43.5"/><path class="i" d="M4.5 18 H11"/><path class="i" d="M4.5 30 H11"/><path class="i" d="M37 18 H43.5"/><path class="i" d="M37 30 H43.5"/><g data-part="glow"><path class="ko i" d="M20.5 19.5 H27.5 A1 1 0 0 1 28.5 20.5 V27.5 A1 1 0 0 1 27.5 28.5 H20.5 A1 1 0 0 1 19.5 27.5 V20.5 A1 1 0 0 1 20.5 19.5 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chip"><path d="M15 11 H33 A4 4 0 0 1 37 15 V33 A4 4 0 0 1 33 37 H15 A4 4 0 0 1 11 33 V15 A4 4 0 0 1 15 11 Z" fill="#22B07D" stroke="#22B07D"/><path d="M18 4.5 V11" fill="none" stroke="#22B07D"/><path d="M30 4.5 V11" fill="none" stroke="#22B07D"/><path d="M18 37 V43.5" fill="none" stroke="#22B07D"/><path d="M30 37 V43.5" fill="none" stroke="#22B07D"/><path d="M4.5 18 H11" fill="none" stroke="#22B07D"/><path d="M4.5 30 H11" fill="none" stroke="#22B07D"/><path d="M37 18 H43.5" fill="none" stroke="#22B07D"/><path d="M37 30 H43.5" fill="none" stroke="#22B07D"/><g data-part="glow"><path d="M20.5 19.5 H27.5 A1 1 0 0 1 28.5 20.5 V27.5 A1 1 0 0 1 27.5 28.5 H20.5 A1 1 0 0 1 19.5 27.5 V20.5 A1 1 0 0 1 20.5 19.5 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {chip: null, glow: "chip"},
  motion: [{verb: "press", sfx: "click", part: "chip", depth: 2.5, hold: 120}, {verb: "light", sfx: "beep", glow: "glow", blink: 1, hold: 450, delay: 260, tone: "none"}],
};
