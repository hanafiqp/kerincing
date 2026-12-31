// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "burger-simple",
  label: "Burger simple",
  group: "Food",
  story: "Top bun lifts, the patty sizzles",
  color: "#F5A63A",
  accent: "#6cc24a",
  simple: "burger",
  line: `<g data-part="bun"><path class="s" d="M6 20.5 C6 11 13.5 6.5 24 6.5 C34.5 6.5 42 11 42 20.5 Z"/></g><path class="s" d="M6 35 H42 A6.5 6.5 0 0 1 35.5 41.5 H12.5 A6.5 6.5 0 0 1 6 35 Z"/><path d="M5 28 C8.42 25 11.08 25 14.5 28 C17.92 31 20.58 31 24 28 C27.42 25 30.08 25 33.5 28 C36.92 31 39.58 31 43 28"/>`,
  glyph: `<g data-part="bun"><path class="b" d="M6 20.5 C6 11 13.5 6.5 24 6.5 C34.5 6.5 42 11 42 20.5 Z"/></g><path class="b" d="M6 35 H42 A6.5 6.5 0 0 1 35.5 41.5 H12.5 A6.5 6.5 0 0 1 6 35 Z"/><path class="i" d="M5 28 C8.42 25 11.08 25 14.5 28 C17.92 31 20.58 31 24 28 C27.42 25 30.08 25 33.5 28 C36.92 31 39.58 31 43 28"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bun"><path d="M6 20.5 C6 11 13.5 6.5 24 6.5 C34.5 6.5 42 11 42 20.5 Z" fill="#F5A63A" stroke="#F5A63A"/></g><path d="M6 35 H42 A6.5 6.5 0 0 1 35.5 41.5 H12.5 A6.5 6.5 0 0 1 6 35 Z" fill="#F5A63A" stroke="#F5A63A"/><path d="M5 28 C8.42 25 11.08 25 14.5 28 C17.92 31 20.58 31 24 28 C27.42 25 30.08 25 33.5 28 C36.92 31 39.58 31 43 28" fill="none" stroke="#F5A63A"/></g></svg>`,
  parts: {bun: null},
  motion: [{verb: "open", part: "bun", hinge: [6, 20.5], angle: -12, lift: [0, -1], hold: 520, material: "soft", sfx: "sizzle"}],
};
