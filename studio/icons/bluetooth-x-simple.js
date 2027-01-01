// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bluetooth-x-simple",
  label: "Bluetooth x simple",
  group: "Basic devices",
  story: "Rune pulses, x shakes no",
  color: "#2F80ED",
  body: "ui",
  size: 0.6,
  simple: "bluetooth-x",
  line: `<g data-part="rune"><path class="liq" d="M10 13 L26.55 27.29 M27.13 36.18 L21.5 41 L21.5 4.5 L32 13 L10 32"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="rune"><path class="i o" d="M10 13 L32 32 L21.5 41 V4.5 L32 13 L10 32"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="rune"><path d="M10 13 L32 32 L21.5 41 V4.5 L32 13 L10 32" fill="none" stroke="#2F80ED" stroke-width="4.8"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#2F80ED" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#2F80ED" stroke-width="4.8"/></g></g></svg>`,
  parts: {rune: null, mark: null},
  motion: [{verb: "pop", part: "rune", scale: 1.08, sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
