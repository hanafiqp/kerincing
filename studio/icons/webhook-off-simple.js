// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webhook-off-simple",
  label: "Webhook off simple",
  group: "Device actions",
  story: "Hook tugs, line strikes it out",
  color: "#EC4899",
  body: "ui",
  size: 0.8,
  simple: "webhook-off",
  line: `<g data-part="base"><path class="liq" d="M34.38 25.18 L31.77 11.06 L31.47 10.12 L31.05 9.21 L30.53 8.37 L29.74 7.41 L29 6.75 L28.4 6.31 L27.76 5.93 L26.86 5.52 L25.91 5.22 L25.18 5.08 L24.44 5 L23.44 5.01 L22.7 5.09 L21.73 5.32 L20.8 5.66 L20.13 5.99 L19.5 6.38 L18.71 6.98 L18.01 7.69 L17.54 8.27"/><path class="liq" d="M12.05 33.7 L31.4 40.58 M43.92 34.6 L43.97 33.61 L43.89 32.62 L43.7 31.65 L43.38 30.7 L42.95 29.81 L42.41 28.97 L41.78 28.21 L41.05 27.53"/><circle class="pt" cx="12.05" cy="33.7" r="2.8"/><path class="liq" d="M13.08 22.31 L6.67 27.77 L6.14 28.3 L5.67 28.87 L5.25 29.48 L4.88 30.13 L4.58 30.82 L4.34 31.52 L4.17 32.25 L4.07 32.99 L4.04 33.73 L4.08 34.47 L4.18 35.21 L4.43 36.17 L4.69 36.87 L5.14 37.76 L5.55 38.38 L6.18 39.15 L6.9 39.83 L7.7 40.42 L8.34 40.8 L9.25 41.2 L10.2 41.49 L11.18 41.66 L11.92 41.7 L12.91 41.66 L13.89 41.49 L14.84 41.2"/><circle class="pt" cx="24" cy="13" r="2.8"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="base"><path class="i o" d="M35.95 33.7 L31.87 11.55 A8 8 0 0 0 16.11 11.67"/><path class="i o" d="M12.05 33.7 L33.27 41.24 A8 8 0 0 0 41.05 27.53"/><path class="i o" d="M24 13 L6.86 27.61 A8 8 0 0 0 14.84 41.2"/><circle class="pt" cx="35.95" cy="33.7" r="2.8"/><circle class="pt" cx="12.05" cy="33.7" r="2.8"/><circle class="pt" cx="24" cy="13" r="2.8"/></g><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M35.95 33.7 L31.87 11.55 A8 8 0 0 0 16.11 11.67" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M12.05 33.7 L33.27 41.24 A8 8 0 0 0 41.05 27.53" fill="none" stroke="#EC4899" stroke-width="4.8"/><path d="M24 13 L6.86 27.61 A8 8 0 0 0 14.84 41.2" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="35.95" cy="33.7" r="2.8" fill="#EC4899"/><circle cx="12.05" cy="33.7" r="2.8" fill="#EC4899"/><circle cx="24" cy="13" r="2.8" fill="#EC4899"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
