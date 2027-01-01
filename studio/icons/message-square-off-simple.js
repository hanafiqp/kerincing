// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-off-simple",
  label: "Message square off simple",
  group: "Basic messages",
  story: "Bubble swells, line strikes it out",
  color: "#16B8A6",
  accent: "#FF5263",
  body: "ui",
  size: 1.1,
  simple: "message-square-off",
  line: `<g data-part="bubble"><path class="s" d="M15.75 6.5 L37.75 6.51 L38.71 6.65 L39.64 6.98 L40.28 7.34 L41.04 7.96 L41.66 8.72 L42.12 9.59 L42.4 10.52 L42.49 11.25 L42.49 30.25 L42.4 30.98 L42.28 31.45 L42.12 31.91 L41.79 32.57"/><path class="s" d="M25.75 35 L13 35 L5.5 42.5 L5.5 14.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
