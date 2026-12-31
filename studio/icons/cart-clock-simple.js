// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cart-clock-simple",
  label: "Cart clock simple",
  group: "Cart & bag",
  story: "Cart rolls, hands tick",
  color: "#2F80ED",
  accent: "#B98CFF",
  body: "metal",
  size: 1.6,
  simple: "cart-clock",
  line: `<path class="s n" d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z"/><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g><g data-part="cart"><path d="M3.4 6.44 L7.36 6.44 L7.83 6.49 L8.29 6.62 L8.91 6.97 L9.27 7.29 L9.67 7.88 L9.91 8.55 L13.08 26.24 L13.28 26.92 L13.63 27.53 L14.12 28.05 L14.5 28.33 L14.92 28.55 L15.6 28.75 L16.07 28.79 L20.77 28.79 M35.28 19.39 L36.84 12.6 L10.7 12.6"/><circle class="pt" cx="16.16" cy="36.36" r="2.8"/></g>`,
  glyph: `<g data-part="cart"><path class="b" d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z"/><path class="i" d="M3.4 6.44 H7.36 A2.64 2.64 0 0 1 9.91 8.55 L13.08 26.24 A3.08 3.08 0 0 0 16.07 28.79 H30.68 A3.08 3.08 0 0 0 33.67 26.42 L36.84 12.6 H10.7"/><circle class="pt" cx="16.16" cy="36.36" r="2.8"/><circle class="pt" cx="30.24" cy="36.36" r="2.8"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cart"><path d="M10.26 10.84 H36.84 L33.67 25.8 A3.08 3.08 0 0 1 30.68 28.79 H16.07 A3.08 3.08 0 0 1 13.08 26.24 Z" fill="#2F80ED" stroke="#2F80ED"/><path d="M3.4 6.44 H7.36 A2.64 2.64 0 0 1 9.91 8.55 L13.08 26.24 A3.08 3.08 0 0 0 16.07 28.79 H30.68 A3.08 3.08 0 0 0 33.67 26.42 L36.84 12.6 H10.7" fill="none" stroke="#2F80ED"/><circle cx="16.16" cy="36.36" r="2.8" fill="#2F80ED"/><circle cx="30.24" cy="36.36" r="2.8" fill="#2F80ED"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {mark: null, hands: "mark", cart: null},
  motion: [{verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle"}, {verb: "spin", part: "hands", pivot: [36.3, 16.3], style: "tick", step: 90, steps: 4, delay: 50}],
};
