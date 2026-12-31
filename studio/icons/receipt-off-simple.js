// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-off-simple",
  label: "Receipt off simple",
  group: "Money actions",
  story: "Receipt feeds, line strikes it out",
  color: "#14B8A6",
  accent: "#FF5263",
  body: "paper",
  size: 0.3,
  simple: "receipt-off",
  line: `<g data-part="base"><path class="s" d="M17 7.75 L19.3 6 L24 9.5 L28.7 6 L33.3 9.5 L38 6 L38 28"/><path class="s" d="M10 28 L10 42 L14.7 38.5 L19.3 42 L24 38.5 L28.7 42 L31 40.25"/><path d="M10 28 L10 19.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28V6l4.7 3.5 4.6-3.5 4.7 3.5 4.7-3.5 4.6 3.5L38 6v22"/><path class="b" d="M10 28v14l4.7-3.5 4.6 3.5 4.7-3.5 4.7 3.5 4.6-3.5L38 42V28"/><path class="ko i" d="M18 20h12"/><path class="ko i" d="M18 28.5h8"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28V6l4.7 3.5 4.6-3.5 4.7 3.5 4.7-3.5 4.6 3.5L38 6v22" fill="#14B8A6" stroke="#14B8A6"/><path d="M10 28v14l4.7-3.5 4.6 3.5 4.7-3.5 4.7 3.5 4.6-3.5L38 42V28" fill="#14B8A6" stroke="#14B8A6"/><path d="M18 20h12" fill="none" stroke="#fff"/><path d="M18 28.5h8" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
