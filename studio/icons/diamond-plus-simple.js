// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-plus-simple",
  label: "Diamond plus simple",
  group: "Basic shopping",
  story: "Gem glints, plus spins in",
  color: "#22B8F0",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.4,
  simple: "diamond-plus",
  line: `<g data-part="gem"><path class="s" d="M23.11 37.65 L22 39 L4 17 L12 6 L32 6 L40 17 L34.95 23.18"/><path d="M4 17 L40 17"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
