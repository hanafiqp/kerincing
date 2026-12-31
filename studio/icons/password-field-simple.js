// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "password-field-simple",
  label: "Password field simple",
  group: "Security",
  story: "Pops, then lights up",
  color: "#8B5CF6",
  simple: "password-field",
  line: `<path class="s" d="M8.5 12.5 H39.5 A5 5 0 0 1 44.5 17.5 V30.5 A5 5 0 0 1 39.5 35.5 H8.5 A5 5 0 0 1 3.5 30.5 V17.5 A5 5 0 0 1 8.5 12.5 Z"/><g data-part="d1"><circle class="pt" cx="12.5" cy="24" r="2.7"/></g><g data-part="d2"><circle class="pt" cx="20.3" cy="24" r="2.7"/></g><g data-part="d3"><circle class="pt" cx="28.1" cy="24" r="2.7"/></g><g data-part="caret"><path d="M35.8 20.5 V27.5"/></g>`,
  glyph: `<path class="b" d="M8.5 12.5 H39.5 A5 5 0 0 1 44.5 17.5 V30.5 A5 5 0 0 1 39.5 35.5 H8.5 A5 5 0 0 1 3.5 30.5 V17.5 A5 5 0 0 1 8.5 12.5 Z"/><g data-part="d1"><circle class="ko pt" cx="12.5" cy="24" r="2.7"/></g><g data-part="d2"><circle class="ko pt" cx="20.3" cy="24" r="2.7"/></g><g data-part="d3"><circle class="ko pt" cx="28.1" cy="24" r="2.7"/></g><g data-part="caret"><path class="ko i" d="M35.8 20.5 V27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 12.5 H39.5 A5 5 0 0 1 44.5 17.5 V30.5 A5 5 0 0 1 39.5 35.5 H8.5 A5 5 0 0 1 3.5 30.5 V17.5 A5 5 0 0 1 8.5 12.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="d1"><circle cx="12.5" cy="24" r="2.7" fill="#fff"/></g><g data-part="d2"><circle cx="20.3" cy="24" r="2.7" fill="#fff"/></g><g data-part="d3"><circle cx="28.1" cy="24" r="2.7" fill="#fff"/></g><g data-part="caret"><path d="M35.8 20.5 V27.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {d1: null, d2: null, d3: null, caret: null},
  motion: [{verb: "pop", part: "d1", scale: 1.45, origin: "50% 50%", delay: 0, tone: "none", sfx: "typing"}, {verb: "pop", part: "d2", scale: 1.45, origin: "50% 50%", delay: 130, tone: "none", sfx: "none"}, {verb: "pop", part: "d3", scale: 1.45, origin: "50% 50%", delay: 260, tone: "none", sfx: "none"}, {verb: "light", glow: "caret", blink: 3, hold: 250, tone: "none"}],
};
