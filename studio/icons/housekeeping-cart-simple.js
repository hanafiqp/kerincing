// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "housekeeping-cart-simple",
  label: "Housekeeping cart simple",
  group: "Housekeeping",
  story: "Slides out and back",
  color: "#15AABF",
  simple: "housekeeping-cart",
  line: `<g data-part="cart"><g data-part="wheelB"><path class="s" d="M20.9 41 A2.9 2.9 0 0 1 18 43.9 A2.9 2.9 0 0 1 15.1 41 A2.9 2.9 0 0 1 18 38.1 A2.9 2.9 0 0 1 20.9 41 Z"/></g><g data-part="wheelF"><path class="s" d="M37.9 41 A2.9 2.9 0 0 1 35 43.9 A2.9 2.9 0 0 1 32.1 41 A2.9 2.9 0 0 1 35 38.1 A2.9 2.9 0 0 1 37.9 41 Z"/></g><path d="M4.5 6 H10.5 V34 H42.5 V14 H10.5 M10.5 24 H42.5"/></g>`,
  glyph: `<g data-part="cart"><g data-part="wheelB"><path class="b" d="M20.9 41 A2.9 2.9 0 0 1 18 43.9 A2.9 2.9 0 0 1 15.1 41 A2.9 2.9 0 0 1 18 38.1 A2.9 2.9 0 0 1 20.9 41 Z"/></g><g data-part="wheelF"><path class="b" d="M37.9 41 A2.9 2.9 0 0 1 35 43.9 A2.9 2.9 0 0 1 32.1 41 A2.9 2.9 0 0 1 35 38.1 A2.9 2.9 0 0 1 37.9 41 Z"/></g><path class="i" d="M4.5 6 H10.5 V34 H42.5 V14 H10.5"/><path class="i" d="M10.5 24 H42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><g data-part="wheelB"><path d="M20.9 41 A2.9 2.9 0 0 1 18 43.9 A2.9 2.9 0 0 1 15.1 41 A2.9 2.9 0 0 1 18 38.1 A2.9 2.9 0 0 1 20.9 41 Z" fill="#15AABF" stroke="#15AABF"/></g><g data-part="wheelF"><path d="M37.9 41 A2.9 2.9 0 0 1 35 43.9 A2.9 2.9 0 0 1 32.1 41 A2.9 2.9 0 0 1 35 38.1 A2.9 2.9 0 0 1 37.9 41 Z" fill="#15AABF" stroke="#15AABF"/></g><path d="M4.5 6 H10.5 V34 H42.5 V14 H10.5" fill="none" stroke="#15AABF"/><path d="M10.5 24 H42.5" fill="none" stroke="#15AABF"/></g></g></svg>`,
  parts: {cart: null, wheelB: "cart", wheelF: "cart"},
  motion: [{verb: "slide", part: "cart", by: [3, 0], hold: 60}],
};
