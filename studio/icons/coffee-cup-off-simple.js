// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-off-simple",
  label: "Coffee cup off simple",
  group: "Everyday actions",
  story: "Cup clinks, line strikes it out",
  color: "#F26B3A",
  accent: "#FFC83D",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-off",
  line: `<g data-part="base"><path class="s" d="M29.84 39.12 L28.78 39.78 L27.65 40.31 L26.71 40.63 L25.49 40.89 L24 41 L17.5 40.99 L16.51 40.89 L15.53 40.69 L14.82 40.48 L13.89 40.12 L13 39.66 L12.16 39.12 L11.57 38.66 L10.84 37.98 L10.34 37.43 L9.74 36.63 L9.22 35.78 L8.88 35.11 L8.37 33.71 L8.2 32.98 L8.05 32 L8 31 L8 18 L8.75 18"/><path d="M27.25 18 L34 18 L34 24.75"/><path d="M34 22 L36.75 22.01 L37.48 22.09 L38.2 22.27 L39.11 22.66 L39.73 23.05 L40.48 23.7 L40.95 24.27 L41.46 25.11 L41.73 25.8 L41.95 26.76 L41.99 27.75 L41.86 28.72 L41.56 29.66 L41.09 30.53 L40.48 31.3"/><path d="M26 6v5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 18h26v13a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31Z"/><path class="i" d="M34 22h2.5a5.5 5.5 0 0 1 0 11h-2.7"/><path class="i" d="M16 6v5"/><path class="i" d="M26 6v5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 18h26v13a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M34 22h2.5a5.5 5.5 0 0 1 0 11h-2.7" fill="none" stroke="#F26B3A"/><path d="M16 6v5" fill="none" stroke="#F26B3A"/><path d="M26 6v5" fill="none" stroke="#F26B3A"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
