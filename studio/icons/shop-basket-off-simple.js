// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-basket-off-simple",
  label: "Shopping basket off simple",
  group: "Checkout actions",
  story: "Basket swings, line strikes it out",
  color: "#E5484D",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.6,
  simple: "shop-basket-off",
  line: `<g data-part="base"><path class="s" d="M8 19 L11.24 38.24 L11.45 38.94 L11.65 39.38 L12.04 40 L12.52 40.54 L13.09 41 L13.72 41.37 L14.4 41.62 L15.36 41.79 L32.64 41.79"/><path d="M18.53 9.41 L20.5 6 M35 19 L27.5 6"/><path d="M4.5 19 L9.75 19 M28.25 19 L43.5 19 M38.32 28.99 L40 19 M19.5 28.75 L19.5 33.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19"/><path class="i" d="M13 19 L20.5 6"/><path class="i" d="M35 19 L27.5 6"/><path class="i" d="M4.5 19 L8 19"/><path class="i" d="M40 19 L43.5 19"/><path class="ko i" d="M8 19 L40 19"/><path class="ko i" d="M19.5 27 V33.5"/><path class="ko i" d="M28.5 27 V33.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 19 L11.2 38 A4.5 4.5 0 0 0 15.6 41.8 H32.4 A4.5 4.5 0 0 0 36.8 38 L40 19" fill="#E5484D" stroke="#E5484D"/><path d="M13 19 L20.5 6" fill="none" stroke="#E5484D"/><path d="M35 19 L27.5 6" fill="none" stroke="#E5484D"/><path d="M4.5 19 L8 19" fill="none" stroke="#E5484D"/><path d="M40 19 L43.5 19" fill="none" stroke="#E5484D"/><path d="M8 19 L40 19" fill="none" stroke="#fff"/><path d="M19.5 27 V33.5" fill="none" stroke="#fff"/><path d="M28.5 27 V33.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
