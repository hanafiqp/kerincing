// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dog-off-simple",
  label: "Dog off simple",
  group: "Plant & pet actions",
  story: "Dog barks, line strikes it out",
  color: "#F2A65A",
  accent: "#FF5263",
  body: "creature",
  size: 1,
  simple: "dog-off",
  line: `<path class="s n" d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z"/><g data-part="base"><path d="M18.75 9.5 L32.5 9.5 M13 26 L13.04 31.53 L13.22 33 L13.55 34.38 L14.11 35.87 L14.51 36.66 L14.96 37.39 L15.88 38.57 L16.48 39.17 L17.11 39.72 L17.79 40.21 L18.7 40.74 L19.47 41.11 L20.27 41.41 L21.1 41.65 L21.97 41.83 L22.85 41.95 L23.77 42 L24.69 41.98 L25.59 41.9 L26.47 41.75 L27.52 41.48 L28.33 41.19 L29.11 40.84 L30.03 40.32 L30.72 39.84"/><path d="M4.68 13.82 L4.5 15.21 L4.48 16.73 L4.69 19.25 L5.06 21.6 L5.52 23.42 L6.1 24.98 L6.79 26.26 L7.46 27.1 L7.94 27.52 L8.33 27.76 L8.73 27.93 L9.16 28.02 L9.61 28 L10.02 27.89 L10.4 27.68 L10.85 27.27 L11.15 26.87 L11.41 26.41 L11.65 25.87 L11.91 25.06 L12.26 23.44 L12.48 21.61"/><path d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z"/><path class="i" d="M15.5 9.5 H32.5"/><path class="i" d="M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26"/><path class="i" d="M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5"/><path class="i" d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5"/><circle class="ko pt" cx="19.5" cy="22" r="2.4"/><circle class="ko pt" cx="28.5" cy="22" r="2.4"/><circle class="ko pt" cx="24" cy="31.5" r="3.2"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.5 9.5 H32.5 C35.4 12 35.4 15 35.4 18.5 L35 30.5 C35 37.5 30.2 42 24 42 S13 37.5 13 30.5 L12.6 18.5 C12.6 15 12.6 12 15.5 9.5 Z" fill="#F2A65A" stroke="#F2A65A"/><path d="M15.5 9.5 H32.5" fill="none" stroke="#F2A65A"/><path d="M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26" fill="none" stroke="#F2A65A"/><path d="M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5" fill="none" stroke="#F2A65A"/><path d="M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5" fill="none" stroke="#F2A65A"/><circle cx="19.5" cy="22" r="2.4" fill="#fff"/><circle cx="28.5" cy="22" r="2.4" fill="#fff"/><circle cx="24" cy="31.5" r="3.2" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "woof", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
