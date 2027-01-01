// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-off-simple",
  label: "Gauge off simple",
  group: "Chart actions",
  story: "Needle swings, line strikes it out",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-off",
  line: `<g data-part="base"><path class="liq" d="M8.5 38 L7.73 36.71 L7.18 35.59 L6.69 34.44 L6.22 33.02 L5.87 31.56 L5.66 30.33 L5.54 29.08 L5.5 27.84 L5.55 26.59 L5.68 25.34 L5.89 24.11 L6.26 22.66 L6.65 21.47 L7.23 20.09 L7.92 18.76 L8.57 17.69 M19.3 10.01 L20.52 9.73 L21.76 9.54 L23 9.43 L24.25 9.4 L25.5 9.46 L26.49 9.57 L27.72 9.78 L28.94 10.07 L30.13 10.45 L31.06 10.8 L32.2 11.32 L33.3 11.91 L34.15 12.44 L35.17 13.16 L36.14 13.94 L37.06 14.8 L37.91 15.71 L38.7 16.67 L39.43 17.69 L40.08 18.76 L40.66 19.86 L41.17 21.01 L41.52 21.94 L41.88 23.14 L42.16 24.36 L42.32 25.34 L42.45 26.59 L42.5 27.84 L42.46 29.08 L42.34 30.33 L42.13 31.56 L41.85 32.78"/><path class="liq" d="M30.17 21.11 L32.5 18.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M8.5 38 A18.5 18.5 0 1 1 39.5 38"/><path class="i o" d="M24 28 L32.5 18.5"/><circle class="pt" cx="24" cy="28" r="3.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.5 38 A18.5 18.5 0 1 1 39.5 38" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M24 28 L32.5 18.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="24" cy="28" r="3.4" fill="#FF5F57"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
