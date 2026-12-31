// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-simple",
  label: "Server simple",
  group: "Cloud & servers",
  story: "Lights blink one by one",
  color: "#7A6BFF",
  body: "metal",
  size: 1.8,
  simple: "server",
  line: `<path class="s" d="M10 26.5 H38 A4 4 0 0 1 42 30.5 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V30.5 A4 4 0 0 1 10 26.5 Z"/><path class="s" d="M10 7 H38 A4 4 0 0 1 42 11 V17.5 A4 4 0 0 1 38 21.5 H10 A4 4 0 0 1 6 17.5 V11 A4 4 0 0 1 10 7 Z"/><g data-part="led1"><circle class="pt" cx="14" cy="14.25" r="2.4"/></g><g data-part="led2"><circle class="pt" cx="14" cy="33.75" r="2.4"/></g>`,
  glyph: `<path class="b" d="M10 26.5 H38 A4 4 0 0 1 42 30.5 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V30.5 A4 4 0 0 1 10 26.5 Z"/><path class="b" d="M10 7 H38 A4 4 0 0 1 42 11 V17.5 A4 4 0 0 1 38 21.5 H10 A4 4 0 0 1 6 17.5 V11 A4 4 0 0 1 10 7 Z"/><g data-part="led1"><circle class="ko pt" cx="14" cy="14.25" r="2.4"/></g><g data-part="led2"><circle class="ko pt" cx="14" cy="33.75" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26.5 H38 A4 4 0 0 1 42 30.5 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V30.5 A4 4 0 0 1 10 26.5 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M10 7 H38 A4 4 0 0 1 42 11 V17.5 A4 4 0 0 1 38 21.5 H10 A4 4 0 0 1 6 17.5 V11 A4 4 0 0 1 10 7 Z" fill="#7A6BFF" stroke="#7A6BFF"/><g data-part="led1"><circle cx="14" cy="14.25" r="2.4" fill="#fff"/></g><g data-part="led2"><circle cx="14" cy="33.75" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {led1: null, led2: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "beep"}, {verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none"}],
};
