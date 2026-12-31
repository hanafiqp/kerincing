// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cart-x-simple",
  label: "Cart x simple",
  group: "Shopping",
  story: "Cart rolls, x shakes no",
  color: "#2F80ED",
  body: "metal",
  size: 1.6,
  simple: "cart-x",
  line: `<g data-part="cart"><path class="liq" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g><g data-part="mark"><path class="liq" d="M22 10 L32 20 M32 10 L22 20"/></g>`,
  glyph: `<g data-part="cart"><path class="i o" d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14"/><circle class="pt" cx="18.5" cy="41" r="2.8"/><circle class="pt" cx="34.5" cy="41" r="2.8"/></g><g data-part="mark"><path class="i o" d="M22 10 L32 20"/><path class="i o" d="M32 10 L22 20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M4 7 H8.5 A3 3 0 0 1 11.4 9.4 L15 29.5 A3.5 3.5 0 0 0 18.4 32.4 H35 A3.5 3.5 0 0 0 38.4 29.7 L42 14" fill="none" stroke="#2F80ED" stroke-width="4.8"/><circle cx="18.5" cy="41" r="2.8" fill="#2F80ED"/><circle cx="34.5" cy="41" r="2.8" fill="#2F80ED"/></g><g data-part="mark"><path d="M22 10 L32 20" fill="none" stroke="#2F80ED" stroke-width="4.8"/><path d="M32 10 L22 20" fill="none" stroke="#2F80ED" stroke-width="4.8"/></g></g></svg>`,
  parts: {cart: null, mark: null},
  motion: [{verb: "slide", part: "cart", by: [2, 0], hold: 60, sfx: "rattle"}, {verb: "ring", part: "mark", pivot: [27, 15], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
