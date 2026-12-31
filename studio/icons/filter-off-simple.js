// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-off-simple",
  label: "Filter off simple",
  group: "Basic tools",
  story: "Funnel shakes, line strikes it out",
  color: "#B565F2",
  accent: "#FF5263",
  body: "plastic",
  size: 0.8,
  simple: "filter-off",
  line: `<g data-part="funnel"><path class="s" d="M17.25 8 L42.5 8 L31.02 21.94"/><path d="M28.5 37.75 L28.5 41 L19.5 36 L19.5 28.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M5.5 8 H42.5 L28.5 25 V41 L19.5 36 V25 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
