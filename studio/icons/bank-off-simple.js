// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-off-simple",
  label: "Bank off simple",
  group: "Building actions",
  story: "Doors open, line strikes it out",
  color: "#16A394",
  accent: "#FF5263",
  body: "stone",
  size: 7,
  simple: "bank-off",
  line: `<g data-part="base"><path class="s" d="M18.53 9.4 L24 6 L42.5 17.5 L26.75 17.5"/><path d="M8.25 17.5 L5.5 17.5 L7.18 16.45"/><path d="M10.5 24 L10.5 34 M19.5 28.75 L19.5 34 M37.5 24 L37.5 28.25 M6 41.5 L32.25 41.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.5 17.5 L24 6 L42.5 17.5 Z"/><path class="i" d="M10.5 24 V34"/><path class="i" d="M19.5 24 V34"/><path class="i" d="M28.5 24 V34"/><path class="i" d="M37.5 24 V34"/><path class="i" d="M6 41.5 H42"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.5 17.5 L24 6 L42.5 17.5 Z" fill="#16A394" stroke="#16A394"/><path d="M10.5 24 V34" fill="none" stroke="#16A394"/><path d="M19.5 24 V34" fill="none" stroke="#16A394"/><path d="M28.5 24 V34" fill="none" stroke="#16A394"/><path d="M37.5 24 V34" fill="none" stroke="#16A394"/><path d="M6 41.5 H42" fill="none" stroke="#16A394"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "stamp", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
