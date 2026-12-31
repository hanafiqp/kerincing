// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keycard-simple",
  label: "Room keycard simple",
  group: "Front desk",
  story: "Card taps, lock blinks green",
  color: "#D6409F",
  simple: "keycard",
  line: `<g data-part="card"><path class="s" d="M15 5.5 H33 A5 5 0 0 1 38 10.5 V37.5 A5 5 0 0 1 33 42.5 H15 A5 5 0 0 1 10 37.5 V10.5 A5 5 0 0 1 15 5.5 Z"/><g data-part="lit"><path class="s lt" d="M28 28 A4 4 0 0 1 24 32 A4 4 0 0 1 20 28 A4 4 0 0 1 24 24 A4 4 0 0 1 28 28 Z"/><path d="M24 32 V36"/></g><path d="M18 14 H30"/></g>`,
  glyph: `<g data-part="card"><path class="b" d="M15 5.5 H33 A5 5 0 0 1 38 10.5 V37.5 A5 5 0 0 1 33 42.5 H15 A5 5 0 0 1 10 37.5 V10.5 A5 5 0 0 1 15 5.5 Z"/><g data-part="lit"><path class="ko i" d="M28 28 A4 4 0 0 1 24 32 A4 4 0 0 1 20 28 A4 4 0 0 1 24 24 A4 4 0 0 1 28 28 Z"/><path class="ko i" d="M24 32 V36"/></g><path class="ko i" d="M18 14 H30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="card"><path d="M15 5.5 H33 A5 5 0 0 1 38 10.5 V37.5 A5 5 0 0 1 33 42.5 H15 A5 5 0 0 1 10 37.5 V10.5 A5 5 0 0 1 15 5.5 Z" fill="#D6409F" stroke="#D6409F"/><g data-part="lit"><path d="M28 28 A4 4 0 0 1 24 32 A4 4 0 0 1 20 28 A4 4 0 0 1 24 24 A4 4 0 0 1 28 28 Z" fill="none" stroke="#fff"/><path d="M24 32 V36" fill="none" stroke="#fff"/></g><path d="M18 14 H30" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {card: null, lit: "card"},
  motion: [{verb: "press", part: "card", depth: 2}, {verb: "light", glow: "lit", delay: 80, hold: 520, tone: "ping"}],
};
