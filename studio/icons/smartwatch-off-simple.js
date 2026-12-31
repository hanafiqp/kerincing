// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartwatch-off-simple",
  label: "Smartwatch off simple",
  group: "Device actions",
  story: "Watch taps the wrist, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "glass",
  size: 0.3,
  simple: "smartwatch-off",
  line: `<g data-part="base"><path class="s" d="M25.75 35 L14.01 34.98 L13.28 34.86 L12.34 34.56 L11.47 34.09 L10.7 33.48 L10.05 32.73 L9.54 31.89 L9.2 30.96 L9.02 29.99 L9 18.25"/><path d="M21.25 12 L26.5 12 L27.48 12.09 L28.2 12.27 L29.11 12.66 L29.73 13.05 L30.3 13.52 L30.8 14.07 L31.34 14.89 L31.73 15.8 L31.91 16.52 L32 17.5 L32 22.75"/><path d="M15.29 5.97 L15.5 5 L25.5 5 L27 12 M14 35 L15.5 42 L25.5 42 L26.79 35.97"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z"/><path class="i" d="M14 12 L15.5 5 H25.5 L27 12"/><path class="i" d="M14 35 L15.5 42 H25.5 L27 35"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 12 L15.5 5 H25.5 L27 12" fill="none" stroke="#FF8A3D"/><path d="M14 35 L15.5 42 H25.5 L27 35" fill="none" stroke="#FF8A3D"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
