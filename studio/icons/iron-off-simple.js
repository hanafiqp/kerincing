// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-off-simple",
  label: "Iron off simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, line strikes it out",
  color: "#3BA4F5",
  accent: "#FF5263",
  body: "metal",
  size: 0.6,
  simple: "iron-off",
  line: `<g data-part="base"><path class="s" d="M29.25 38.5 L5 38.5 L5.1 37.22 L5.26 35.99 L5.5 34.81 L5.8 33.67 L6.17 32.58 L6.59 31.54 L7.08 30.55 L7.74 29.43 L8.36 28.56 L9.03 27.73 L9.75 26.96 L10.68 26.11 L11.51 25.45 L12.38 24.85 L13.3 24.31 L14.46 23.73"/><path d="M31.25 22 L38 22 L40.97 31.8 M38 22 L36 13.4 L35.85 12.92 L35.53 12.25 L35.1 11.63 L34.58 11.1 L33.98 10.66 L33.07 10.24 L32.59 10.1 L31.85 10 L19.23 10"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z"/><path class="i" d="M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17"/><circle class="ko pt" cx="27.5" cy="30.2" r="2.4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5 38.5 C5.5 28 13 22 23 22 H38 L43 38.5 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M38 22 L36 13.4 A4.5 4.5 0 0 0 31.6 10 H17" fill="none" stroke="#3BA4F5"/><circle cx="27.5" cy="30.2" r="2.4" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
