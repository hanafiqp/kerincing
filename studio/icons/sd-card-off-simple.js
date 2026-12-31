// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sd-card-off-simple",
  label: "Sd card off simple",
  group: "Device actions",
  story: "Card clicks in, line strikes it out",
  color: "#4F7BFF",
  accent: "#FF5263",
  body: "plastic",
  size: 0.15,
  simple: "sd-card-off",
  line: `<g data-part="base"><path class="s" d="M31.42 40.74 L30.72 40.93 L30 41 L11.76 40.99 L11.04 40.88 L10.36 40.65 L9.73 40.29 L9.17 39.83 L8.71 39.27 L8.35 38.64 L8.12 37.96 L8.01 37.24 L8 17.25"/><path d="M14.75 5.5 L25 5.5 L28.53 9.03 L34 14.5 L34 24.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z"/><path class="ko i" d="M16 13 V18.5"/><path class="ko i" d="M23.5 13 V18.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M16 13 V18.5" fill="none" stroke="#fff"/><path d="M23.5 13 V18.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
