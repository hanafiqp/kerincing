// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bot-simple",
  label: "Bot simple",
  group: "Basic tools",
  story: "Tilts its head and hums",
  color: "#2FA8F0",
  body: "metal",
  size: 0.8,
  simple: "bot",
  line: `<g data-part="bot"><path class="s" d="M12.5 15 H35.5 A6 6 0 0 1 41.5 21 V36 A6 6 0 0 1 35.5 42 H12.5 A6 6 0 0 1 6.5 36 V21 A6 6 0 0 1 12.5 15 Z"/><path d="M24 15 V8.5"/><circle class="pt" cx="24" cy="6.5" r="2.8"/><path d="M17.5 24 V26.5 M30.5 24 V26.5 M19 34 H29"/></g>`,
  glyph: `<g data-part="bot"><path class="b" d="M12.5 15 H35.5 A6 6 0 0 1 41.5 21 V36 A6 6 0 0 1 35.5 42 H12.5 A6 6 0 0 1 6.5 36 V21 A6 6 0 0 1 12.5 15 Z"/><path class="i" d="M24 15 V8.5"/><circle class="pt" cx="24" cy="6.5" r="2.8"/><path class="ko i" d="M17.5 24 V26.5"/><path class="ko i" d="M30.5 24 V26.5"/><path class="ko i" d="M19 34 H29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bot"><path d="M12.5 15 H35.5 A6 6 0 0 1 41.5 21 V36 A6 6 0 0 1 35.5 42 H12.5 A6 6 0 0 1 6.5 36 V21 A6 6 0 0 1 12.5 15 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M24 15 V8.5" fill="none" stroke="#2FA8F0"/><circle cx="24" cy="6.5" r="2.8" fill="#2FA8F0"/><path d="M17.5 24 V26.5" fill="none" stroke="#fff"/><path d="M30.5 24 V26.5" fill="none" stroke="#fff"/><path d="M19 34 H29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {bot: null},
  motion: [{verb: "ring", part: "bot", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor"}],
};
