// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gift-card-simple",
  label: "Gift card simple",
  group: "Payments",
  story: "Gift card slides out of its sleeve",
  color: "#E546A8",
  simple: "gift-card",
  line: `<g data-part="card"><path class="s" d="M10.5 16 H37.5 A6 6 0 0 1 43.5 22 V36 A6 6 0 0 1 37.5 42 H10.5 A6 6 0 0 1 4.5 36 V22 A6 6 0 0 1 10.5 16 Z"/><path class="s" d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"/><path d="M18 16 V42 M28.5 33 H35"/></g>`,
  glyph: `<g data-part="card"><path class="b" d="M10.5 16 H37.5 A6 6 0 0 1 43.5 22 V36 A6 6 0 0 1 37.5 42 H10.5 A6 6 0 0 1 4.5 36 V22 A6 6 0 0 1 10.5 16 Z"/><path class="gap b" d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"/><path class="b" d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"/><path class="ko i" d="M18 16 V42"/><path class="ko i" d="M28.5 33 H35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="card"><path d="M10.5 16 H37.5 A6 6 0 0 1 43.5 22 V36 A6 6 0 0 1 37.5 42 H10.5 A6 6 0 0 1 4.5 36 V22 A6 6 0 0 1 10.5 16 Z" fill="#E546A8" stroke="#E546A8"/><path d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18" fill="#E546A8" stroke="#E546A8"/><path d="M18 16 V42" fill="none" stroke="#fff"/><path d="M28.5 33 H35" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {card: null},
  motion: [{verb: "slide", part: "card", by: [0, -2.4], hold: 400, material: "drawer"}],
};
