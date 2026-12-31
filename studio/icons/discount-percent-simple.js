// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "discount-percent-simple",
  label: "Discount simple",
  group: "Payments",
  story: "Sale sticker spins round",
  color: "#FF4D6D",
  simple: "discount-percent",
  line: `<g data-part="seal"><path class="s" d="M30.58 8.11 A7.4 7.4 0 0 1 39.89 17.42 A7.4 7.4 0 0 1 39.89 30.58 A7.4 7.4 0 0 1 30.58 39.89 A7.4 7.4 0 0 1 17.42 39.89 A7.4 7.4 0 0 1 8.11 30.58 A7.4 7.4 0 0 1 8.11 17.42 A7.4 7.4 0 0 1 17.42 8.11 A7.4 7.4 0 0 1 30.58 8.11 Z"/><path d="M18.4 29.6 L29.6 18.4"/><circle class="pt" cx="18.6" cy="18.6" r="2.6"/><circle class="pt" cx="29.4" cy="29.4" r="2.6"/></g>`,
  glyph: `<g data-part="seal"><path class="b" d="M30.58 8.11 A7.4 7.4 0 0 1 39.89 17.42 A7.4 7.4 0 0 1 39.89 30.58 A7.4 7.4 0 0 1 30.58 39.89 A7.4 7.4 0 0 1 17.42 39.89 A7.4 7.4 0 0 1 8.11 30.58 A7.4 7.4 0 0 1 8.11 17.42 A7.4 7.4 0 0 1 17.42 8.11 A7.4 7.4 0 0 1 30.58 8.11 Z"/><path class="ko i" d="M18.4 29.6 L29.6 18.4"/><circle class="ko pt" cx="18.6" cy="18.6" r="2.6"/><circle class="ko pt" cx="29.4" cy="29.4" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="seal"><path d="M30.58 8.11 A7.4 7.4 0 0 1 39.89 17.42 A7.4 7.4 0 0 1 39.89 30.58 A7.4 7.4 0 0 1 30.58 39.89 A7.4 7.4 0 0 1 17.42 39.89 A7.4 7.4 0 0 1 8.11 30.58 A7.4 7.4 0 0 1 8.11 17.42 A7.4 7.4 0 0 1 17.42 8.11 A7.4 7.4 0 0 1 30.58 8.11 Z" fill="#FF4D6D" stroke="#FF4D6D"/><path d="M18.4 29.6 L29.6 18.4" fill="none" stroke="#fff"/><circle cx="18.6" cy="18.6" r="2.6" fill="#fff"/><circle cx="29.4" cy="29.4" r="2.6" fill="#fff"/></g></g></svg>`,
  parts: {seal: null},
  motion: [{verb: "spin", part: "seal", pivot: [24, 24], turns: 1, duration: 950, sound: "whoosh"}],
};
