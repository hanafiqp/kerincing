// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shopping-cart-simple",
  label: "Shopping cart simple",
  group: "Shopping",
  story: "Cart rolls forward, wheels spin",
  color: "#2F80ED",
  simple: "shopping-cart",
  line: `<path class="s n" d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z"/><g data-part="cart"><path d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14 H12.3"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g>`,
  glyph: `<g data-part="cart"><path class="b" d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z"/><path class="i" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14 H12.3"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M11.8 12 H42 L38.4 29 A3.5 3.5 0 0 1 35 32.4 H18.4 A3.5 3.5 0 0 1 15 29.5 Z" fill="#2F80ED" stroke="#2F80ED"/><path d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14 H12.3" fill="none" stroke="#2F80ED"/><circle cx="18.5" cy="41" r="2.8" fill="#2F80ED"/><circle cx="34.5" cy="41" r="2.8" fill="#2F80ED"/></g></g></svg>`,
  parts: {cart: null},
  motion: [{verb: "slide", sfx: "skate", part: "cart", by: [3, 0], hold: 260, material: "none"}],
};
