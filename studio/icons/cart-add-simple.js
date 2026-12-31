// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cart-add-simple",
  label: "Add to cart simple",
  group: "Shopping",
  story: "Slides out and back, then pops",
  color: "#22C55E",
  simple: "cart-add",
  line: `<g data-part="cart"><path class="liq" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g><g data-part="mark"><path class="liq" d="M27 8 V22 M20 15 H34"/></g>`,
  glyph: `<g data-part="cart"><path class="i o" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g><g data-part="mark"><path class="i o" d="M27 8 V22"/><path class="i o" d="M20 15 H34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14" fill="none" stroke="#22C55E" stroke-width="4.8"/><circle cx="18.5" cy="41" r="2.8" fill="#22C55E"/><circle cx="34.5" cy="41" r="2.8" fill="#22C55E"/></g><g data-part="mark"><path d="M27 8 V22" fill="none" stroke="#22C55E" stroke-width="4.8"/><path d="M20 15 H34" fill="none" stroke="#22C55E" stroke-width="4.8"/></g></g></svg>`,
  parts: {cart: null, mark: null},
  motion: [{verb: "slide", part: "cart", by: [2, 0], hold: 60, sfx: "rattle"}, {verb: "pop", part: "mark", scale: 1.25, delay: 300}],
};
