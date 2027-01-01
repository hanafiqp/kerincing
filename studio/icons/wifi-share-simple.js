// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-share-simple",
  label: "Wi-Fi share simple",
  group: "Hardware",
  story: "Waves pulse, share spreads",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-share",
  line: `<g data-part="base"><path class="liq" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="liq" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="liq" d="M41.8 30.6 L31 36.5 L41.8 42.4"/><circle class="pt" cx="31" cy="36.5" r="3.1"/><circle class="pt" cx="41.8" cy="30.6" r="3.1"/><circle class="pt" cx="41.8" cy="42.4" r="3.1"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="i o" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><g data-part="mark"><path class="i o" d="M41.8 30.6 L31 36.5 L41.8 42.4"/><circle class="pt" cx="31" cy="36.5" r="3.1"/><circle class="pt" cx="41.8" cy="30.6" r="3.1"/><circle class="pt" cx="41.8" cy="42.4" r="3.1"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="21" cy="32.4" r="3" fill="#1E9BF0"/></g><g data-part="mark"><path d="M41.8 30.6 L31 36.5 L41.8 42.4" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="31" cy="36.5" r="3.1" fill="#1E9BF0"/><circle cx="41.8" cy="30.6" r="3.1" fill="#1E9BF0"/><circle cx="41.8" cy="42.4" r="3.1" fill="#1E9BF0"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "beep", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150}],
};
