// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hand-wave-simple",
  label: "Hand wave simple",
  group: "Hands",
  story: "Waves hello",
  color: "#FFB067",
  accent: "#5B7CFF",
  body: "creature",
  size: 0.5,
  simple: "hand-wave",
  line: `<g data-part="hand"><path class="s" d="M31.5 22v-9a3.5 3.5 0 0 1 7 0v16.5a13 13 0 0 1-13 13h-1.5a12 12 0 0 1-9.6-4.8L8.7 29.5a3.2 3.2 0 0 1 5-4l3.8 5"/><path class="s" d="M24.5 21V9a3.5 3.5 0 0 1 7 0v13"/><path class="s" d="M17.5 28.5V13a3.5 3.5 0 0 1 7 0v9"/></g>`,
  glyph: `<g data-part="hand"><path class="b" d="M31.5 22v-9a3.5 3.5 0 0 1 7 0v16.5a13 13 0 0 1-13 13h-1.5a12 12 0 0 1-9.6-4.8L8.7 29.5a3.2 3.2 0 0 1 5-4l3.8 5"/><path class="b" d="M17.5 20 H38.5 V29.5 A13 13 0 0 1 25.5 42.5 H24 C20 42.5 17 40.4 14.4 37.7 L17.5 28.5 Z"/><path class="b" d="M24.5 21V9a3.5 3.5 0 0 1 7 0v13"/><path class="b" d="M17.5 28.5V13a3.5 3.5 0 0 1 7 0v9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hand"><path d="M31.5 22v-9a3.5 3.5 0 0 1 7 0v16.5a13 13 0 0 1-13 13h-1.5a12 12 0 0 1-9.6-4.8L8.7 29.5a3.2 3.2 0 0 1 5-4l3.8 5" fill="#FFB067" stroke="#FFB067"/><path d="M17.5 20 H38.5 V29.5 A13 13 0 0 1 25.5 42.5 H24 C20 42.5 17 40.4 14.4 37.7 L17.5 28.5 Z" fill="#FFB067" stroke="#FFB067"/><path d="M24.5 21V9a3.5 3.5 0 0 1 7 0v13" fill="#FFB067" stroke="#FFB067"/><path d="M17.5 28.5V13a3.5 3.5 0 0 1 7 0v9" fill="#FFB067" stroke="#FFB067"/></g></g></svg>`,
  parts: {hand: null},
  motion: [{verb: "ring", part: "hand", pivot: [25, 44], amp: 11, cycles: 3, tone: "none", sfx: "whistle"}],
};
