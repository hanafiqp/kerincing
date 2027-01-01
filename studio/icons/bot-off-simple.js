// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-off-simple",
  label: "Bot off simple",
  group: "Basic tools",
  story: "Head tilts, line strikes it out",
  color: "#2FA8F0",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bot-off",
  line: `<g data-part="bot"><path class="s" d="M32.75 42 L12 41.98 L11.03 41.82 L10.09 41.49 L9.22 41.02 L8.62 40.58 L8.26 40.24 L7.92 39.88 L7.48 39.28 L7.01 38.41 L6.83 37.95 L6.63 37.23 L6.52 36.5 L6.5 36 L6.52 20.5 L6.68 19.53 L7.01 18.59 L7.35 17.93 L7.92 17.12"/><path d="M24.25 15 L35.5 15 L36.24 15.05 L37.21 15.25 L38.14 15.61 L38.99 16.12 L39.74 16.76 L40.38 17.51 L40.89 18.36 L41.25 19.29 L41.45 20.26 L41.5 21 L41.5 32.25"/><path d="M24 14.75 L24 8.5"/><circle class="pt" cx="24" cy="6.5" r="2.8"/><path d="M19 34 L24.75 34"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M12.5 15 H35.5 A6 6 0 0 1 41.5 21 V36 A6 6 0 0 1 35.5 42 H12.5 A6 6 0 0 1 6.5 36 V21 A6 6 0 0 1 12.5 15 Z"/><path class="i" d="M24 15 V8.5"/><circle class="pt" cx="24" cy="6.5" r="2.8"/><path class="ko i" d="M17.5 24 V26.5"/><path class="ko i" d="M30.5 24 V26.5"/><path class="ko i" d="M19 34 H29"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M12.5 15 H35.5 A6 6 0 0 1 41.5 21 V36 A6 6 0 0 1 35.5 42 H12.5 A6 6 0 0 1 6.5 36 V21 A6 6 0 0 1 12.5 15 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M24 15 V8.5" fill="none" stroke="#2FA8F0"/><circle cx="24" cy="6.5" r="2.8" fill="#2FA8F0"/><path d="M17.5 24 V26.5" fill="none" stroke="#fff"/><path d="M30.5 24 V26.5" fill="none" stroke="#fff"/><path d="M19 34 H29" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bot: null, mark: null},
  motion: [{verb: "ring", part: "bot", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
