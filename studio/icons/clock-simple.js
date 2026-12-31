// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-simple",
  label: "Clock simple",
  group: "Basics",
  story: "Hands tick round",
  color: "#2FA8F0",
  body: "metal",
  size: 0.8,
  simple: "clock",
  line: `<g data-part="face"><path class="s" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/><g data-part="hands"><path d="M24 13.5 V24 L31 28"/></g></g>`,
  glyph: `<g data-part="face"><path class="b" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/><g data-part="hands"><path class="ko i" d="M24 13.5 V24 L31 28"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face"><path d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z" fill="#2FA8F0" stroke="#2FA8F0"/><g data-part="hands"><path d="M24 13.5 V24 L31 28" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face: null, hands: "face"},
  motion: [{verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 90, steps: 4}],
};
