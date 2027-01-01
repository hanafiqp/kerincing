// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-off-simple",
  label: "Door off simple",
  group: "Room & key actions",
  story: "Someone knocks, line strikes it out",
  color: "#2E7DD1",
  accent: "#FF5263",
  body: "wood",
  size: 3,
  simple: "door-off",
  line: `<g data-part="base"><path class="s" d="M15.25 6 L33.24 6.01 L33.96 6.12 L34.64 6.35 L35.27 6.71 L35.83 7.17 L36.29 7.73 L36.65 8.36 L36.88 9.04 L36.99 9.76 L37 27.75"/><path d="M11 42 L11 20.25"/><path d="M5 42 L32.75 42"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42"/><path class="i" d="M5 42 H43"/><circle class="ko pt" cx="29" cy="25" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11 42 V10 A4 4 0 0 1 15 6 H33 A4 4 0 0 1 37 10 V42" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M5 42 H43" fill="none" stroke="#2E7DD1"/><circle cx="29" cy="25" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
