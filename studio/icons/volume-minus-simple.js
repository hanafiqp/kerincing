// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "volume-minus-simple",
  label: "Volume minus simple",
  group: "Basic devices",
  story: "Speaker thumps, minus slides",
  color: "#14B8A6",
  accent: "#FF8F4A",
  body: "ui",
  size: 1.1,
  simple: "volume-minus",
  line: `<g data-part="base"><path class="s" d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z"/><path d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12"/><path d="M33.32 9.96 L34.05 10.92 L34.84 12.11 L35.52 13.33 L36.11 14.59 L36.58 15.87 L36.96 17.18 L37.23 18.5 L37.41 19.84 L37.47 21.18 L37.44 22.52 L37.3 23.85 L37.06 25.18 L36.72 26.49 L36.28 27.79 L35.73 29.05 L35.2 30.09"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z"/><path class="i" d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12"/><path class="i" d="M33.32 9.96 C38.86 16.74 38.86 26.06 33.32 32.84"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12" fill="none" stroke="#14B8A6"/><path d="M33.32 9.96 C38.86 16.74 38.86 26.06 33.32 32.84" fill="none" stroke="#14B8A6"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "pop", scale: 1.08, sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
