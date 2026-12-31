// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hand-stop-simple",
  label: "Hand stop simple",
  group: "Hands",
  story: "Palm goes up: stop",
  color: "#FFB067",
  body: "creature",
  size: 0.6,
  simple: "hand-stop",
  line: `<g data-part="all"><path class="s" d="M34.5 23 V16 A3.5 3.5 0 0 1 41.5 16 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21.5 43.5 18.3 41.6 15.7 38 L6.6 28.6 A3.4 3.4 0 0 1 11.4 23.7 L13.5 25.8"/><path class="s" d="M20.5 22 V8 A3.5 3.5 0 0 1 27.5 8 V22"/><path class="s" d="M27.5 22 V10 A3.5 3.5 0 0 1 34.5 10 V23"/><path class="s" d="M13.5 25.8 V13 A3.5 3.5 0 0 1 20.5 13 V23"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M13.5 19 H41.5 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21 43.5 17 40 13.5 34 Z"/><path class="b" d="M34.5 23 V16 A3.5 3.5 0 0 1 41.5 16 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21.5 43.5 18.3 41.6 15.7 38 L6.6 28.6 A3.4 3.4 0 0 1 11.4 23.7 L13.5 25.8"/><path class="b" d="M20.5 22 V8 A3.5 3.5 0 0 1 27.5 8 V22"/><path class="b" d="M27.5 22 V10 A3.5 3.5 0 0 1 34.5 10 V23"/><path class="b" d="M13.5 25.8 V13 A3.5 3.5 0 0 1 20.5 13 V23"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M13.5 19 H41.5 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21 43.5 17 40 13.5 34 Z" fill="#FFB067" stroke="#FFB067"/><path d="M34.5 23 V16 A3.5 3.5 0 0 1 41.5 16 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21.5 43.5 18.3 41.6 15.7 38 L6.6 28.6 A3.4 3.4 0 0 1 11.4 23.7 L13.5 25.8" fill="#FFB067" stroke="#FFB067"/><path d="M20.5 22 V8 A3.5 3.5 0 0 1 27.5 8 V22" fill="#FFB067" stroke="#FFB067"/><path d="M27.5 22 V10 A3.5 3.5 0 0 1 34.5 10 V23" fill="#FFB067" stroke="#FFB067"/><path d="M13.5 25.8 V13 A3.5 3.5 0 0 1 20.5 13 V23" fill="#FFB067" stroke="#FFB067"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "press", part: "all", depth: 2.4, sfx: "deny"}],
};
