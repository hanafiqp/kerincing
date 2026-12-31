// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laundry-bag-simple",
  label: "Laundry bag simple",
  group: "Concierge",
  story: "Cord toggle cinches, bag puffs up",
  color: "#38A3F1",
  simple: "laundry-bag",
  line: `<g data-part="bag"><path class="s" d="M17 14 C9 19 5.5 27 6.5 36 A7.5 7.5 0 0 0 14 43.5 H34 A7.5 7.5 0 0 0 41.5 36 C42.5 27 39 19 31 14"/><path class="s" d="M17 14 L14 4.5 H34 L31 14"/><path d="M16 30 C18.7 26.5 21.3 26.5 24 30 S29.3 33.5 32 30"/><g data-part="toggle"><path d="M15 14 H33"/></g></g>`,
  glyph: `<g data-part="bag"><path class="b" d="M17 14 C9 19 5.5 27 6.5 36 A7.5 7.5 0 0 0 14 43.5 H34 A7.5 7.5 0 0 0 41.5 36 C42.5 27 39 19 31 14"/><path class="gap b" d="M17 14 L14 4.5 H34 L31 14"/><path class="b" d="M17 14 L14 4.5 H34 L31 14"/><g data-part="toggle"><path class="ko i" d="M15 14 H33"/></g><path class="ko i" d="M16 30 C18.7 26.5 21.3 26.5 24 30 S29.3 33.5 32 30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bag"><path d="M17 14 C9 19 5.5 27 6.5 36 A7.5 7.5 0 0 0 14 43.5 H34 A7.5 7.5 0 0 0 41.5 36 C42.5 27 39 19 31 14" fill="#38A3F1" stroke="#38A3F1"/><path d="M17 14 L14 4.5 H34 L31 14" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17 14 L14 4.5 H34 L31 14" fill="#38A3F1" stroke="#38A3F1"/><g data-part="toggle"><path d="M15 14 H33" fill="none" stroke="#fff"/></g><path d="M16 30 C18.7 26.5 21.3 26.5 24 30 S29.3 33.5 32 30" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {bag: null, toggle: "bag"},
  motion: [{verb: "slide", part: "toggle", by: [0, -4.5], hold: 260, material: "zip"}, {verb: "pop", part: "bag", scale: 1.08, origin: "50% 100%", tone: "none", delay: 280, sfx: "rustle"}],
};
