// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webhook-plus-simple",
  label: "Webhook plus simple",
  group: "Device actions",
  story: "Hook tugs, plus spins in",
  color: "#EC4899",
  body: "ui",
  size: 0.8,
  simple: "webhook-plus",
  line: `<g data-part="base"><path class="liq" d="M30.85 26.28 L27.82 9.95 L27.51 9.01 L27.06 8.12 L26.5 7.3 L25.82 6.57 L25.05 5.94 L24.41 5.54 L23.51 5.13 L22.56 4.84 L21.82 4.71 L20.82 4.67 L19.83 4.76 L18.87 5 L17.94 5.37 L17.29 5.73 L16.48 6.31 L15.76 7 L15.15 7.79 L14.66 8.66 L14.29 9.58 L14.06 10.55"/><path class="liq" d="M10.48 29.94 L23.32 34.5"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><path class="liq" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55"/><path class="i o" d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51"/><path class="i o" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="31.52" cy="29.94" r="2.8"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i o" d="M36.5 29.5 V43.5"/><path class="i o" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="31.52" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="10.48" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="21" cy="11.72" r="2.8" fill="#EC4899"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
