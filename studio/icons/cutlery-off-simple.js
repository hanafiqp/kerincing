// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-off-simple",
  label: "Cutlery off simple",
  group: "Everyday actions",
  story: "Fork taps, line strikes it out",
  color: "#4C9BF5",
  body: "metal",
  size: 0.3,
  simple: "cutlery-off",
  line: `<g data-part="base"><path class="liq" d="M10.18 19.24 L10.99 20.18 L11.76 20.82 M22 12.75 L22 6 M15.5 24.75 L15.5 42"/><path class="liq" d="M36.5 27.25 L36.5 6 L34.95 6.89 L34.24 7.4 L33.41 8.09 L32.79 8.7 L32.07 9.51 L31.54 10.2 L30.94 11.13 L30.12 12.74 L29.77 13.6 L29.4 14.73 L29.14 15.67 L28.88 16.9 L28.59 19.26"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M9 6v9.5a6.5 6.5 0 0 0 13 0V6"/><path class="i o" d="M15.5 6v36"/><path class="i o" d="M36.5 42V6c-5.3 2.6-8 8-8 15.5V28h8"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 6v9.5a6.5 6.5 0 0 0 13 0V6" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M15.5 6v36" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M36.5 42V6c-5.3 2.6-8 8-8 15.5V28h8" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
