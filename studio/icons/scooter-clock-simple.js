// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scooter-clock-simple",
  label: "Scooter clock simple",
  group: "Stock & transport actions",
  story: "Scooter buzzes, hands tick",
  color: "#5CCB8A",
  accent: "#B98CFF",
  body: "metal",
  size: 1,
  simple: "scooter-clock",
  line: `<g data-part="base"><path class="s" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path d="M22.76 6.88 L27.6 6.88 L30.13 20.39 M29.1 14.8 L29.21 17.7 L29.12 20.74 M19.56 32.84 L14.4 32.84 M3.84 25.8 L3.9 24.54 L4.08 23.35 L4.39 22.25 L4.9 21.04 L5.45 20.14 L6.11 19.34 L6.88 18.65 L7.75 18.07 L8.52 17.69 L9.35 17.4 L10.24 17.18 L11.19 17.04 L12.2 17 L19.24 17 L20.86 28.63"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path class="b" d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z"/><path class="i" d="M22.76 6.88 H27.6 L31.56 28"/><path class="i" d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4"/><path class="i" d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M22.76 6.88 H27.6 L31.56 28" fill="none" stroke="#5CCB8A"/><path d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4" fill="none" stroke="#5CCB8A"/><path d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84" fill="none" stroke="#5CCB8A"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
