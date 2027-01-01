// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-off-simple",
  label: "School off simple",
  group: "Building actions",
  story: "School bell rings, line strikes it out",
  color: "#FFB627",
  accent: "#FF5263",
  body: "stone",
  size: 6,
  simple: "school-off",
  line: `<g data-part="base"><path class="s" d="M13 27 L5 27 L5 42 L32.75 42"/><path d="M24 14 V4.5 L31 7 L24 9.5"/><path d="M13 42 L13 22.5 L13.2 22.35 M23.61 14.3 L24 14 L35 22.5 L35 25.75 M43 33.75 L43 27 L36.25 27 M24 42 L24 34"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13 27 H5 V42 H43 V27 H35"/><path class="gap b" d="M13 42 V22.5 L24 14 L35 22.5 V42"/><path class="b" d="M13 42 V22.5 L24 14 L35 22.5 V42"/><path class="i" d="M24 14 V4.5 L31 7 L24 9.5"/><path class="ko i" d="M24 42 V34"/><circle class="ko pt" cx="24" cy="24.5" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13 27 H5 V42 H43 V27 H35" fill="#FFB627" stroke="#FFB627"/><path d="M13 42 V22.5 L24 14 L35 22.5 V42" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M13 42 V22.5 L24 14 L35 22.5 V42" fill="#FFB627" stroke="#FFB627"/><path d="M24 14 V4.5 L31 7 L24 9.5" fill="none" stroke="#FFB627"/><path d="M24 42 V34" fill="none" stroke="#fff"/><circle cx="24" cy="24.5" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
