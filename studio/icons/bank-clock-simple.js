// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-clock-simple",
  label: "Bank clock simple",
  group: "Work & school",
  story: "Vault thumps, hands tick",
  color: "#16A394",
  accent: "#B98CFF",
  body: "stone",
  size: 6,
  simple: "bank-clock",
  line: `<g data-part="base"><path class="s" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path d="M9.12 21.4 L9.12 30.2 M17.04 21.4 L17.04 30.2 M5.16 36.8 L19.63 36.8"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path class="i" d="M9.12 21.4 V30.2"/><path class="i" d="M17.04 21.4 V30.2"/><path class="i" d="M24.96 21.4 V30.2"/><path class="i" d="M32.88 21.4 V30.2"/><path class="i" d="M5.16 36.8 H36.84"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 15.68 L21 5.56 L37.28 15.68 Z" fill="#16A394" stroke="#16A394"/><path d="M9.12 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M17.04 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M24.96 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M32.88 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M5.16 36.8 H36.84" fill="none" stroke="#16A394"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
