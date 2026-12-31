// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "luggage-cart-simple",
  label: "Luggage cart simple",
  group: "Housekeeping",
  story: "Slides out and back, then shakes",
  color: "#F5B82E",
  simple: "luggage-cart",
  line: `<g data-part="cart"><g data-part="bags"><path class="s" d="M19 35 V20 A3 3 0 0 1 22 17 H36 A3 3 0 0 1 39 20 V35"/><path d="M25 17 V13 A3 3 0 0 1 28 10 H30 A3 3 0 0 1 33 13 V17"/></g><path d="M4.5 6.5 H8 A3.5 3.5 0 0 1 11.5 10 V35 H43.5"/><circle class="pt" cx="16.5" cy="42" r="2.8"/><circle class="pt" cx="37" cy="42" r="2.8"/></g>`,
  glyph: `<g data-part="cart"><g data-part="bags"><path class="b" d="M19 35 V20 A3 3 0 0 1 22 17 H36 A3 3 0 0 1 39 20 V35"/><path class="i" d="M25 17 V13 A3 3 0 0 1 28 10 H30 A3 3 0 0 1 33 13 V17"/></g><path class="i" d="M4.5 6.5 H8 A3.5 3.5 0 0 1 11.5 10 V35 H43.5"/><circle class="pt" cx="16.5" cy="42" r="2.8"/><circle class="pt" cx="37" cy="42" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><g data-part="bags"><path d="M19 35 V20 A3 3 0 0 1 22 17 H36 A3 3 0 0 1 39 20 V35" fill="#F5B82E" stroke="#F5B82E"/><path d="M25 17 V13 A3 3 0 0 1 28 10 H30 A3 3 0 0 1 33 13 V17" fill="none" stroke="#F5B82E"/></g><path d="M4.5 6.5 H8 A3.5 3.5 0 0 1 11.5 10 V35 H43.5" fill="none" stroke="#F5B82E"/><circle cx="16.5" cy="42" r="2.8" fill="#F5B82E"/><circle cx="37" cy="42" r="2.8" fill="#F5B82E"/></g></g></svg>`,
  parts: {cart: null, bags: "cart"},
  motion: [{verb: "slide", part: "cart", by: [2, 0], hold: 420, material: "none", sfx: "skate"}, {verb: "ring", part: "bags", pivot: [29, 35], style: "rattle", amp: 2, tone: "none", delay: 80}],
};
