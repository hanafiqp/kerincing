// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cat-off-simple",
  label: "Cat off simple",
  group: "Plant & pet actions",
  story: "Cat answers, line strikes it out",
  color: "#FF9F43",
  accent: "#FF5263",
  body: "creature",
  size: 0.4,
  simple: "cat-off",
  line: `<g data-part="base"><path class="s" d="M21.14 11.81 L23.47 11.68 L26.09 11.75 L27.36 11.87 L28.56 12.04 L29.68 12.27 L30.5 12.5 L39.5 7 L39.5 26.26 L39.4 28.02 L39.1 29.92"/><path class="s" d="M30.92 40.13 L29.7 40.6 L28.64 40.92 L27.31 41.21 L26.16 41.38 L24.73 41.49 L23.51 41.49 L22.31 41.43 L20.92 41.25 L19.8 41.03 L18.72 40.74 L17.68 40.37 L16.49 39.85 L15.55 39.35 L14.48 38.66 L13.49 37.88 L12.73 37.16 L12.02 36.39 L11.36 35.56 L10.77 34.67 L10.35 33.92 L9.87 32.94 L9.46 31.91 L9.12 30.82 L8.9 29.92 L8.63 28.26 L8.51 26.77 L8.5 17.75"/><path d="M3.5 28.5 L14 30.5 M44.5 28.5 L38.88 29.57"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z"/><path class="i" d="M3.5 28.5 L9.23 29.59"/><path class="i" d="M44.5 28.5 L38.77 29.59"/><circle class="ko pt" cx="17.5" cy="22" r="2.4"/><circle class="ko pt" cx="30.5" cy="22" r="2.4"/><circle class="ko pt" cx="24" cy="30" r="3"/><path class="ko i" d="M9.23 29.59 L14 30.5"/><path class="ko i" d="M38.77 29.59 L34 30.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z" fill="#FF9F43" stroke="#FF9F43"/><path d="M3.5 28.5 L9.23 29.59" fill="none" stroke="#FF9F43"/><path d="M44.5 28.5 L38.77 29.59" fill="none" stroke="#FF9F43"/><circle cx="17.5" cy="22" r="2.4" fill="#fff"/><circle cx="30.5" cy="22" r="2.4" fill="#fff"/><circle cx="24" cy="30" r="3" fill="#fff"/><path d="M9.23 29.59 L14 30.5" fill="none" stroke="#fff"/><path d="M38.77 29.59 L34 30.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "meow", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
