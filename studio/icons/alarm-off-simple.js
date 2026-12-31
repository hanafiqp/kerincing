// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "alarm-off-simple",
  label: "Alarm off simple",
  group: "Basic places & time",
  story: "Alarm rattles, line strikes it out",
  color: "#FF6B6B",
  accent: "#FFC83D",
  body: "metal",
  size: 0.7,
  simple: "alarm-off",
  line: `<g data-part="clock"><path class="s" d="M30 39.2 L28.86 39.66 L27.91 39.96 L26.95 40.2 L25.73 40.4 L24.5 40.49 L23.5 40.49 L22.52 40.42 L21.54 40.29 L20.33 40.03 L19.38 39.74 L18.45 39.4 L17.33 38.87 L16.26 38.26 L15.44 37.7 L14.66 37.09 L13.75 36.25 L13.07 35.53 L12.3 34.56 L11.61 33.53 L11.13 32.67 L10.7 31.78 L10.26 30.62 L9.97 29.67 L9.75 28.71 L9.58 27.48 L9.51 26.5 L9.52 25.26 L9.6 24.27 L9.8 23.05 L10.04 22.09 L10.42 20.91 L10.8 20"/><path class="s" d="M21.05 11.8 L22.76 11.55 L23.75 11.5 L24.74 11.52 L26.46 11.71 L28.15 12.11 L29.09 12.42 L30 12.8 L31.53 13.61 L32.96 14.6 L34.25 15.75 L35.4 17.04 L36.39 18.47 L37.2 20 L37.58 20.91 L37.89 21.85 L38.29 23.54 L38.42 24.52 L38.49 25.5 L38.45 27.24 L38.2 28.95"/><path d="M13.7 36.3 L9 41.5 M42.5 14.5 L34.5 6.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="clock"><path class="b" d="M38.5 26 A14.5 14.5 0 0 1 24 40.5 A14.5 14.5 0 0 1 9.5 26 A14.5 14.5 0 0 1 24 11.5 A14.5 14.5 0 0 1 38.5 26 Z"/><path class="i" d="M13.7 36.3 L9 41.5"/><path class="i" d="M34.3 36.3 L39 41.5"/><path class="i" d="M5.5 14.5 L13.5 6.5"/><path class="i" d="M42.5 14.5 L34.5 6.5"/><path class="ko i" d="M24 18 V26 L29.5 29"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="clock"><path d="M38.5 26 A14.5 14.5 0 0 1 24 40.5 A14.5 14.5 0 0 1 9.5 26 A14.5 14.5 0 0 1 24 11.5 A14.5 14.5 0 0 1 38.5 26 Z" fill="#FF6B6B" stroke="#FF6B6B"/><path d="M13.7 36.3 L9 41.5" fill="none" stroke="#FF6B6B"/><path d="M34.3 36.3 L39 41.5" fill="none" stroke="#FF6B6B"/><path d="M5.5 14.5 L13.5 6.5" fill="none" stroke="#FF6B6B"/><path d="M42.5 14.5 L34.5 6.5" fill="none" stroke="#FF6B6B"/><path d="M24 18 V26 L29.5 29" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {clock: null, mark: null},
  motion: [{verb: "ring", part: "clock", pivot: [24, 42], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
