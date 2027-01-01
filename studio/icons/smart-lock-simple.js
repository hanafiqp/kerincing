// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smart-lock-simple",
  label: "Smart lock simple",
  group: "Security",
  story: "Keypad lights, beeps, lever turns",
  color: "#10B981",
  accent: "#C9D2DE",
  simple: "smart-lock",
  line: `<g data-part="pad"><path class="s" d="M14 4.5 H27 A5 5 0 0 1 32 9.5 V38.5 A5 5 0 0 1 27 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><g data-part="padGlow"><circle class="pt" cx="16.7" cy="13.5" r="2.4"/><circle class="pt" cx="24.3" cy="13.5" r="2.4"/><circle class="pt" cx="16.7" cy="21" r="2.4"/><circle class="pt" cx="24.3" cy="21" r="2.4"/></g></g><g data-part="lever"><path d="M20.5 33.5 H42"/></g>`,
  glyph: `<g data-part="pad"><path class="b" d="M14 4.5 H27 A5 5 0 0 1 32 9.5 V38.5 A5 5 0 0 1 27 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><g data-part="padGlow"><circle class="ko pt" cx="16.7" cy="13.5" r="2.4"/><circle class="ko pt" cx="24.3" cy="13.5" r="2.4"/><circle class="ko pt" cx="16.7" cy="21" r="2.4"/><circle class="ko pt" cx="24.3" cy="21" r="2.4"/></g></g><g data-part="lever"><path class="i" d="M32 33.5 L42 33.5"/><path class="ko i" d="M20.5 33.5 L32 33.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pad"><path d="M14 4.5 H27 A5 5 0 0 1 32 9.5 V38.5 A5 5 0 0 1 27 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z" fill="#10B981" stroke="#10B981"/><g data-part="padGlow"><circle cx="16.7" cy="13.5" r="2.4" fill="#fff"/><circle cx="24.3" cy="13.5" r="2.4" fill="#fff"/><circle cx="16.7" cy="21" r="2.4" fill="#fff"/><circle cx="24.3" cy="21" r="2.4" fill="#fff"/></g></g><g data-part="lever"><path d="M32 33.5 L42 33.5" fill="none" stroke="#10B981"/><path d="M20.5 33.5 L32 33.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {pad: null, padGlow: "pad", lever: null},
  motion: [{verb: "press", sfx: "beep", part: "pad", depth: 1, glow: "padGlow"}, {verb: "open", sfx: "success", part: "lever", hinge: [21, 34], angle: 34, hold: 420, delay: 380}],
};
