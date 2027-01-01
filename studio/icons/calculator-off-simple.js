// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calculator-off-simple",
  label: "Calculator off simple",
  group: "Desk & paper actions",
  story: "Keys tap, line strikes it out",
  color: "#22C55E",
  accent: "#FF5263",
  body: "plastic",
  size: 0.4,
  simple: "calculator-off",
  line: `<g data-part="base"><path class="s" d="M14.25 5 L34.75 5.01 L35.71 5.15 L36.64 5.48 L37.28 5.84 L38.04 6.46 L38.66 7.22 L39.12 8.09 L39.4 9.02 L39.49 9.75 L39.5 30.25"/><path class="s" d="M33.75 43 L13.25 42.99 L12.52 42.9 L11.59 42.62 L10.72 42.16 L9.96 41.54 L9.34 40.78 L8.98 40.14 L8.65 39.21 L8.51 38.25 L8.5 17.75"/><path d="M23.25 14 L31 14"/><circle class="pt" cx="16.8" cy="34" r="2.4"/><circle class="pt" cx="24" cy="34" r="2.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.5 5 H34.5 A5 5 0 0 1 39.5 10 V38 A5 5 0 0 1 34.5 43 H13.5 A5 5 0 0 1 8.5 38 V10 A5 5 0 0 1 13.5 5 Z"/><path class="ko i" d="M17 14 H31"/><circle class="ko pt" cx="16.8" cy="24.5" r="2.4"/><circle class="ko pt" cx="24" cy="24.5" r="2.4"/><circle class="ko pt" cx="16.8" cy="34" r="2.4"/><circle class="ko pt" cx="24" cy="34" r="2.4"/><path class="ko i" d="M31.2 24.5 V34"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.5 5 H34.5 A5 5 0 0 1 39.5 10 V38 A5 5 0 0 1 34.5 43 H13.5 A5 5 0 0 1 8.5 38 V10 A5 5 0 0 1 13.5 5 Z" fill="#22C55E" stroke="#22C55E"/><path d="M17 14 H31" fill="none" stroke="#fff"/><circle cx="16.8" cy="24.5" r="2.4" fill="#fff"/><circle cx="24" cy="24.5" r="2.4" fill="#fff"/><circle cx="16.8" cy="34" r="2.4" fill="#fff"/><circle cx="24" cy="34" r="2.4" fill="#fff"/><path d="M31.2 24.5 V34" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
