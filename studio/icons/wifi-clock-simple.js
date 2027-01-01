// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-clock-simple",
  label: "Wi-Fi clock simple",
  group: "Hardware",
  story: "Waves pulse, hands tick",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi-clock",
  line: `<g data-part="base"><path class="liq" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="liq" d="M10.88 24.48 L11.63 23.85 L12.6 23.15 L13.6 22.52 L14.62 21.99 L15.46 21.61 L16.52 21.23 L17.6 20.92 L18.69 20.71 L19.57 20.59 L20.67 20.52 L21.77 20.54 L22.87 20.64 L23.96 20.83 L25.05 21.1 L26.12 21.45 L26.96 21.79"/></g><g data-part="mark"><path class="liq" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="liq" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0"/><path class="i o" d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0"/><circle class="pt" cx="21" cy="32.4" r="3"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i o" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i o" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 17 c9.68 -9.24 23.76 -9.24 33.44 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><path d="M10.88 24.48 c5.98 -5.28 14.26 -5.28 20.24 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><circle cx="21" cy="32.4" r="3" fill="#1E9BF0"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#1E9BF0" stroke-width="4.8"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "beep", part: "base"}, {verb: "spin", part: "hands", pivot: [37.3, 36.9], style: "tick", step: 90, steps: 4, delay: 50}],
};
