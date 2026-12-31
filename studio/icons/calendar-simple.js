// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-simple",
  label: "Calendar simple",
  group: "Front desk",
  story: "Folds and springs back, then pops",
  color: "#E8483F",
  simple: "calendar",
  line: `<g data-part="page"><path class="s" d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z"/><path d="M7 20.5h34"/><g data-part="d1"><circle class="pt" cx="16.5" cy="31" r="2.4"/></g><g data-part="d2"><circle class="pt" cx="24" cy="31" r="2.4"/></g><g data-part="d3"><circle class="pt" cx="31.5" cy="31" r="2.4"/></g></g><path d="M16 6v7.5 M32 6v7.5"/>`,
  glyph: `<g data-part="page"><path class="b" d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z"/><g data-part="d1"><circle class="ko pt" cx="16.5" cy="31" r="2.4"/></g><g data-part="d2"><circle class="ko pt" cx="24" cy="31" r="2.4"/></g><g data-part="d3"><circle class="ko pt" cx="31.5" cy="31" r="2.4"/></g><path class="ko i" d="M7 20.5h34"/></g><path class="i" d="M16 6 L16 10"/><path class="i" d="M32 6 L32 10"/><path class="ko i" d="M16 10 L16 13.5"/><path class="ko i" d="M32 10 L32 13.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z" fill="#E8483F" stroke="#E8483F"/><g data-part="d1"><circle cx="16.5" cy="31" r="2.4" fill="#fff"/></g><g data-part="d2"><circle cx="24" cy="31" r="2.4" fill="#fff"/></g><g data-part="d3"><circle cx="31.5" cy="31" r="2.4" fill="#fff"/></g><path d="M7 20.5h34" fill="none" stroke="#fff"/></g><path d="M16 6 L16 10" fill="none" stroke="#E8483F"/><path d="M32 6 L32 10" fill="none" stroke="#E8483F"/><path d="M16 10 L16 13.5" fill="none" stroke="#fff"/><path d="M32 10 L32 13.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {page: null, d1: "page", d2: "page", d3: "page"},
  motion: [{verb: "open", part: "page", hinge: [24, 10], mode: "fold", fold: 0.75, hold: 120, material: "paper"}, {verb: "pop", part: "d1", scale: 1.25, delay: 440, tone: "none", sfx: "none"}, {verb: "pop", part: "d2", scale: 1.25, delay: 530, tone: "none", sfx: "none"}, {verb: "pop", part: "d3", scale: 1.25, delay: 620, tone: "none", sfx: "none"}],
};
