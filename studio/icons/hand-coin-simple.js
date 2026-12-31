// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hand-coin-simple",
  label: "Hand coin simple",
  group: "Hands",
  story: "Coin lands in the palm",
  color: "#FFBE2E",
  accent: "#FFB067",
  body: "metal",
  size: 0.2,
  simple: "hand-coin",
  line: `<g data-part="gift"><path class="s" d="M38.3 13 A8.8 8.8 0 0 1 29.5 21.8 A8.8 8.8 0 0 1 20.7 13 A8.8 8.8 0 0 1 29.5 4.2 A8.8 8.8 0 0 1 38.3 13 Z"/><path d="M29.5 10.5 V15.5"/></g><g data-part="hand"><path d="M5.5 27.5 H13 C16.5 27.5 18.5 29.8 22 29.8 H26.5 A3.1 3.1 0 0 1 26.5 36 H21"/><path d="M29.5 34.6 L37.8 29.6 C41.8 27.4 44.8 31.6 41.5 34.6 L33 40.8 C31.2 42.2 29.6 42.6 27.5 42.6 H5.5"/></g>`,
  glyph: `<g data-part="gift"><path class="b" d="M38.3 13 A8.8 8.8 0 0 1 29.5 21.8 A8.8 8.8 0 0 1 20.7 13 A8.8 8.8 0 0 1 29.5 4.2 A8.8 8.8 0 0 1 38.3 13 Z"/><path class="ko i" d="M29.5 10.5 V15.5"/></g><g data-part="hand"><path class="i" d="M5.5 27.5 H13 C16.5 27.5 18.5 29.8 22 29.8 H26.5 A3.1 3.1 0 0 1 26.5 36 H21"/><path class="i" d="M29.5 34.6 L37.8 29.6 C41.8 27.4 44.8 31.6 41.5 34.6 L33 40.8 C31.2 42.2 29.6 42.6 27.5 42.6 H5.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gift"><path d="M38.3 13 A8.8 8.8 0 0 1 29.5 21.8 A8.8 8.8 0 0 1 20.7 13 A8.8 8.8 0 0 1 29.5 4.2 A8.8 8.8 0 0 1 38.3 13 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M29.5 10.5 V15.5" fill="none" stroke="#fff"/></g><g data-part="hand"><path d="M5.5 27.5 H13 C16.5 27.5 18.5 29.8 22 29.8 H26.5 A3.1 3.1 0 0 1 26.5 36 H21" fill="none" stroke="#FFBE2E"/><path d="M29.5 34.6 L37.8 29.6 C41.8 27.4 44.8 31.6 41.5 34.6 L33 40.8 C31.2 42.2 29.6 42.6 27.5 42.6 H5.5" fill="none" stroke="#FFBE2E"/></g></g></svg>`,
  parts: {gift: null, hand: null},
  motion: [{verb: "slide", part: "gift", by: [0, 4], hold: 50, sfx: "coin"}, {verb: "slide", part: "hand", by: [0, 1.4], hold: 50, sfx: "none", delay: 90}],
};
