// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-x-simple",
  label: "Bank x simple",
  group: "Work & school",
  story: "Vault thumps, x shakes no",
  color: "#16A394",
  accent: "#FF5263",
  body: "stone",
  size: 6,
  simple: "bank-x",
  line: `<g data-part="base"><path class="s" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path d="M9.12 21.4 L9.12 30.2 M17.04 21.4 L17.04 30.2 M24.96 21.4 L24.96 30.2 M32.88 21.4 L32.88 25.07 M5.16 36.8 L27.61 36.8"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path class="i" d="M9.12 21.4 V30.2"/><path class="i" d="M17.04 21.4 V30.2"/><path class="i" d="M24.96 21.4 V30.2"/><path class="i" d="M32.88 21.4 V30.2"/><path class="i" d="M5.16 36.8 H36.84"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 15.68 L21 5.56 L37.28 15.68 Z" fill="#16A394" stroke="#16A394"/><path d="M9.12 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M17.04 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M24.96 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M32.88 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M5.16 36.8 H36.84" fill="none" stroke="#16A394"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
