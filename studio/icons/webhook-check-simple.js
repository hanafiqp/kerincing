// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webhook-check-simple",
  label: "Webhook check simple",
  group: "Device actions",
  story: "Hook tugs, check lands",
  color: "#EC4899",
  body: "ui",
  size: 0.8,
  simple: "webhook-check",
  line: `<g data-part="base"><path class="liq" d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55"/><circle class="pt" cx="31.52" cy="29.94" r="2.8"/><path class="liq" d="M10.48 29.94 L23.56 34.58 M38.21 27.76 L37.83 26.84 L37.34 25.98 L36.72 25.2 L36 24.51"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><path class="liq" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55"/><path class="i o" d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51"/><path class="i o" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="31.52" cy="29.94" r="2.8"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i o" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="31.52" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="10.48" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="21" cy="11.72" r="2.8" fill="#EC4899"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
