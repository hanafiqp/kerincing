// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cart-gift-simple",
  label: "Cart gift simple",
  group: "Cart & bag",
  story: "Cart rolls, bow wiggles",
  color: "#2F80ED",
  accent: "#FF6FA5",
  body: "metal",
  size: 1.6,
  simple: "cart-gift",
  line: `<path class="s n" d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z"/><g data-part="mark"><path class="s ac" d="M30.8 34 H42.2 A2 2 0 0 1 44.2 36 V42.6 A2 2 0 0 1 42.2 44.6 H30.8 A2 2 0 0 1 28.8 42.6 V36 A2 2 0 0 1 30.8 34 Z"/><path class="liq" d="M36.5 34 V44.6 M32.2 28.8 L36.5 33.4 L40.8 28.8"/></g><g data-part="cart"><path d="M3.4 6.44 L7.36 6.44 L7.83 6.49 L8.29 6.62 L8.91 6.97 L9.27 7.29 L9.67 7.88 L9.91 8.55 L13.08 26.24 L13.2 26.7 L13.38 27.13 L13.63 27.53 L13.94 27.89 L14.3 28.2 L14.92 28.55 L15.37 28.7 L15.83 28.78 L25.73 28.79 M34.5 22.78 L36.84 12.6 L10.7 12.6"/><circle class="pt" cx="16.16" cy="36.36" r="2.8"/></g>`,
  glyph: `<g data-part="cart"><path class="b" d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z"/><path class="i" d="M3.4 6.44 H7.36 A2.64 2.64 0 0 1 9.91 8.55 L13.08 26.24 A3.08 3.08 0 0 0 16.07 28.79 H30.68 A3.08 3.08 0 0 0 33.67 26.42 L36.84 12.6 H10.7"/><circle class="pt" cx="16.16" cy="36.36" r="2.8"/><circle class="pt" cx="30.24" cy="36.36" r="2.8"/></g><path class="gap b" d="M30.8 34 H42.2 A2 2 0 0 1 44.2 36 V42.6 A2 2 0 0 1 42.2 44.6 H30.8 A2 2 0 0 1 28.8 42.6 V36 A2 2 0 0 1 30.8 34 Z"/><path class="gap i" d="M36.5 34 V44.6"/><path class="gap i" d="M32.2 28.8 L36.5 33.4 L40.8 28.8"/><g data-part="mark"><path class="i" d="M30.8 34 H42.2 A2 2 0 0 1 44.2 36 V42.6 A2 2 0 0 1 42.2 44.6 H30.8 A2 2 0 0 1 28.8 42.6 V36 A2 2 0 0 1 30.8 34 Z"/><path class="i" d="M36.5 34 V44.6"/><path class="i" d="M32.2 28.8 L36.5 33.4 L40.8 28.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z" fill="#2F80ED" stroke="#2F80ED"/><path d="M3.4 6.44 H7.36 A2.64 2.64 0 0 1 9.91 8.55 L13.08 26.24 A3.08 3.08 0 0 0 16.07 28.79 H30.68 A3.08 3.08 0 0 0 33.67 26.42 L36.84 12.6 H10.7" fill="none" stroke="#2F80ED"/><circle cx="16.16" cy="36.36" r="2.8" fill="#2F80ED"/><circle cx="30.24" cy="36.36" r="2.8" fill="#2F80ED"/></g><path d="M30.8 34 H42.2 A2 2 0 0 1 44.2 36 V42.6 A2 2 0 0 1 42.2 44.6 H30.8 A2 2 0 0 1 28.8 42.6 V36 A2 2 0 0 1 30.8 34 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 34 V44.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M32.2 28.8 L36.5 33.4 L40.8 28.8" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.8 34 H42.2 A2 2 0 0 1 44.2 36 V42.6 A2 2 0 0 1 42.2 44.6 H30.8 A2 2 0 0 1 28.8 42.6 V36 A2 2 0 0 1 30.8 34 Z" fill="none" stroke="#FF6FA5"/><path d="M36.5 34 V44.6" fill="none" stroke="#FF6FA5"/><path d="M32.2 28.8 L36.5 33.4 L40.8 28.8" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {mark: null, cart: null},
  motion: [{verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150}],
};
