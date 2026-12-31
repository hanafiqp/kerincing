// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-off-simple",
  label: "Star off simple",
  group: "Interface",
  story: "Star twinkles, line strikes it out",
  color: "#FFB931",
  accent: "#FF5263",
  body: "glass",
  size: 0.6,
  simple: "star-off",
  line: `<g data-part="star"><path class="s" d="M28.23 37.29 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L9.69 18.76"/><path class="s" d="M21.15 11.87 L24 5 L29.41 18.06 L43.5 19.17 L35.39 26.09"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M24 5 L29.41 18.06 L43.5 19.17 L32.75 28.34 L36.05 42.08 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L18.59 18.06 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M24 5 L29.41 18.06 L43.5 19.17 L32.75 28.34 L36.05 42.08 L24 34.7 L11.95 42.08 L15.25 28.34 L4.5 19.17 L18.59 18.06 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {star: null, mark: null},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
