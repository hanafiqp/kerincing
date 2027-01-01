// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bluetooth-off-simple",
  label: "Bluetooth off simple",
  group: "Basic devices",
  story: "Rune pulses, line strikes it out",
  color: "#2F80ED",
  body: "ui",
  size: 0.6,
  simple: "bluetooth-off",
  line: `<g data-part="rune"><path class="liq" d="M27.13 36.18 L21.5 41 L21.5 30.75 M21.5 12.25 L21.5 4.5 L32 13 L26.74 17.55 M16.77 26.15 L10 32"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="rune"><path class="i o" d="M10 13 L32 32 L21.5 41 V4.5 L32 13 L10 32"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="rune"><path d="M10 13 L32 32 L21.5 41 V4.5 L32 13 L10 32" fill="none" stroke="#2F80ED" stroke-width="4.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#2F80ED" stroke-width="4.8"/></g></g></svg>`,
  parts: {rune: null, mark: null},
  motion: [{verb: "pop", part: "rune", scale: 1.08, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
