// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webhook-x-simple",
  label: "Webhook x simple",
  group: "Device actions",
  story: "Hook tugs, x shakes no",
  color: "#EC4899",
  body: "ui",
  size: 0.8,
  simple: "webhook-x",
  line: `<g data-part="base"><path class="liq" d="M30.62 25.07 L27.82 9.95 L27.51 9.01 L27.06 8.12 L26.34 7.11 L25.63 6.4 L24.84 5.8 L24.19 5.43 L23.27 5.04 L22.31 4.79 L21.57 4.69 L20.58 4.68 L19.59 4.81 L18.63 5.08 L17.72 5.48 L16.87 6.01 L16.29 6.48 L15.6 7.19 L15.02 8 L14.66 8.66 L14.29 9.58 L14.06 10.55"/><path class="liq" d="M10.48 29.94 L26.59 35.66 M37.72 26.61 L37.34 25.98 L36.88 25.38 L36 24.51"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><path class="liq" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55"/><path class="i o" d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51"/><path class="i o" d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54"/><circle class="pt" cx="31.52" cy="29.94" r="2.8"/><circle class="pt" cx="10.48" cy="29.94" r="2.8"/><circle class="pt" cx="21" cy="11.72" r="2.8"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.52 29.94 L27.93 10.44 A7.04 7.04 0 0 0 14.06 10.55" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M10.48 29.94 L29.16 36.57 A7.04 7.04 0 0 0 36 24.51" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M21 11.72 L5.92 24.58 A7.04 7.04 0 0 0 12.94 36.54" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="31.52" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="10.48" cy="29.94" r="2.8" fill="#EC4899"/><circle cx="21" cy="11.72" r="2.8" fill="#EC4899"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
