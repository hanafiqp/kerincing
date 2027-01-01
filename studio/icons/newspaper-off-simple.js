// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-off-simple",
  label: "Newspaper off simple",
  group: "Reading & notes",
  story: "Pages rustle, line strikes it out",
  color: "#3F7BF2",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "newspaper-off",
  line: `<g data-part="base"><path class="s" d="M7 16.25 L7.01 36.25 L7.15 37.21 L7.38 37.91 L7.84 38.78 L8.46 39.54 L9.22 40.16 L10.09 40.62 L11.02 40.9 L11.75 40.99 L31.75 41"/><path d="M34 24.75 L33.99 12.76 L33.88 12.04 L33.65 11.36 L33.29 10.73 L32.83 10.17 L32.27 9.71 L31.64 9.35 L30.96 9.12 L30.24 9.01 L18.25 9 M34 19 L42 19 L42 32.75"/><path d="M15 33 L21 33"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M34 37V13a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v23a5 5 0 0 0 5 5h26"/><path class="i" d="M34 19h8v18a4 4 0 0 1-8 0"/><path class="ko i" d="M15 18h11"/><path class="ko i" d="M15 25.5h11"/><path class="ko i" d="M15 33h6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M34 37V13a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v23a5 5 0 0 0 5 5h26" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M34 19h8v18a4 4 0 0 1-8 0" fill="none" stroke="#3F7BF2"/><path d="M15 18h11" fill="none" stroke="#fff"/><path d="M15 25.5h11" fill="none" stroke="#fff"/><path d="M15 33h6" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
