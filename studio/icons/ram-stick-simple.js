// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ram-stick-simple",
  label: "RAM simple",
  group: "AI & hardware",
  story: "Gets pressed, then pops",
  color: "#1FA9E8",
  accent: "#FFC23D",
  body: "plastic",
  size: 0.5,
  simple: "ram-stick",
  line: `<g data-part="stick"><path class="s" d="M8 11 H40 A4 4 0 0 1 44 15 V27 A4 4 0 0 1 40 31 H8 A4 4 0 0 1 4 27 V15 A4 4 0 0 1 8 11 Z"/><path d="M11 31 V38 M19.7 31 V38 M28.3 31 V38 M37 31 V38"/><g data-part="m1"><path d="M14 18.5 V23.5"/></g><g data-part="m2"><path d="M24 18.5 V23.5"/></g><g data-part="m3"><path d="M34 18.5 V23.5"/></g></g>`,
  glyph: `<g data-part="stick"><path class="b" d="M8 11 H40 A4 4 0 0 1 44 15 V27 A4 4 0 0 1 40 31 H8 A4 4 0 0 1 4 27 V15 A4 4 0 0 1 8 11 Z"/><path class="i" d="M11 31 V38"/><path class="i" d="M19.7 31 V38"/><path class="i" d="M28.3 31 V38"/><path class="i" d="M37 31 V38"/><g data-part="m1"><path class="ko i" d="M14 18.5 V23.5"/></g><g data-part="m2"><path class="ko i" d="M24 18.5 V23.5"/></g><g data-part="m3"><path class="ko i" d="M34 18.5 V23.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="stick"><path d="M8 11 H40 A4 4 0 0 1 44 15 V27 A4 4 0 0 1 40 31 H8 A4 4 0 0 1 4 27 V15 A4 4 0 0 1 8 11 Z" fill="#1FA9E8" stroke="#1FA9E8"/><path d="M11 31 V38" fill="none" stroke="#1FA9E8"/><path d="M19.7 31 V38" fill="none" stroke="#1FA9E8"/><path d="M28.3 31 V38" fill="none" stroke="#1FA9E8"/><path d="M37 31 V38" fill="none" stroke="#1FA9E8"/><g data-part="m1"><path d="M14 18.5 V23.5" fill="none" stroke="#fff"/></g><g data-part="m2"><path d="M24 18.5 V23.5" fill="none" stroke="#fff"/></g><g data-part="m3"><path d="M34 18.5 V23.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {stick: null, m1: "stick", m2: "stick", m3: "stick"},
  motion: [{verb: "press", sfx: "click", part: "stick", depth: 3, hold: 900}, {verb: "pop", part: "m1", scale: 1.35, origin: "50% 50%", delay: 250, tone: "none", sfx: "none"}, {verb: "pop", part: "m2", scale: 1.35, origin: "50% 50%", delay: 430, tone: "none", sfx: "none"}, {verb: "pop", part: "m3", scale: 1.35, origin: "50% 50%", delay: 610, tone: "none", sfx: "none"}],
};
