// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-simple",
  label: "Message square simple",
  group: "Basic messages",
  story: "Bubble swells",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square",
  line: `<g data-part="bubble"><path class="s" d="M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z" fill="#16B8A6" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "bubble"}],
};
