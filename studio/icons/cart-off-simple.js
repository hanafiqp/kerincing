// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cart-off-simple",
  label: "Cart off simple",
  group: "Shopping",
  story: "Cart rolls, line strikes it out",
  color: "#2F80ED",
  accent: "#FF5263",
  body: "metal",
  size: 1.6,
  simple: "cart-off",
  line: `<path class="s n" d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z"/><g data-part="cart"><path d="M13.81 22.88 L15.05 29.74 L15.2 30.2 L15.41 30.63 L15.68 31.04 L16 31.4 L16.37 31.71 L16.77 31.97 L17.44 32.25 L17.92 32.36 L18.4 32.4 L23.11 32.4 M38.51 29.22 L42 14 L23.28 14"/><circle class="pt" cx="18.5" cy="41" r="2.8"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="cart"><path class="b" d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z"/><path class="i" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14 H12.3"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z" fill="#2F80ED" stroke="#2F80ED"/><path d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14 H12.3" fill="none" stroke="#2F80ED"/><circle cx="18.5" cy="41" r="2.8" fill="#2F80ED"/><circle cx="34.5" cy="41" r="2.8" fill="#2F80ED"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {cart: null, mark: null},
  motion: [{verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
