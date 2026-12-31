// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webhook-simple",
  label: "Webhook simple",
  group: "Build & deploy",
  story: "A call passes from hook to hook",
  color: "#EC4899",
  body: "ui",
  size: 0.5,
  simple: "webhook",
  line: `<g data-part="up"><path class="liq" d="M35.95 33.7 L31.87 11.55 A8 8 0 0 0 16.11 11.67"/><circle class="pt" cx="35.95" cy="33.7" r="2.8"/></g><g data-part="right"><path class="liq" d="M12.05 33.7 L33.27 41.24 A8 8 0 0 0 41.05 27.53"/><circle class="pt" cx="12.05" cy="33.7" r="2.8"/></g><g data-part="left"><path class="liq" d="M24 13 L6.86 27.61 A8 8 0 0 0 14.84 41.2"/><circle class="pt" cx="24" cy="13" r="2.8"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M35.95 33.7 L31.87 11.55 A8 8 0 0 0 16.11 11.67"/><circle class="pt" cx="35.95" cy="33.7" r="2.8"/></g><g data-part="right"><path class="i o" d="M12.05 33.7 L33.27 41.24 A8 8 0 0 0 41.05 27.53"/><circle class="pt" cx="12.05" cy="33.7" r="2.8"/></g><g data-part="left"><path class="i o" d="M24 13 L6.86 27.61 A8 8 0 0 0 14.84 41.2"/><circle class="pt" cx="24" cy="13" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M35.95 33.7 L31.87 11.55 A8 8 0 0 0 16.11 11.67" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="35.95" cy="33.7" r="2.8" fill="#EC4899"/></g><g data-part="right"><path d="M12.05 33.7 L33.27 41.24 A8 8 0 0 0 41.05 27.53" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="12.05" cy="33.7" r="2.8" fill="#EC4899"/></g><g data-part="left"><path d="M24 13 L6.86 27.61 A8 8 0 0 0 14.84 41.2" fill="none" stroke="#EC4899" stroke-width="4.8"/><circle cx="24" cy="13" r="2.8" fill="#EC4899"/></g></g></svg>`,
  parts: {up: null, right: null, left: null},
  motion: [{verb: "pop", part: "up", scale: 1.08}, {verb: "pop", part: "right", scale: 1.08, delay: 150, tone: "none", sfx: "click"}, {verb: "pop", part: "left", scale: 1.08, delay: 300, tone: "none", sfx: "click"}],
};
