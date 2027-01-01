// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-x-simple",
  label: "Wi-Fi x simple",
  group: "Basic devices",
  story: "Waves pulse, x shakes no",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-x",
  line: `<g data-part="base"><path class="liq" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="liq" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="i o" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="21" cy="32.4" r="3" fill="#1E9BF0"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "touch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
