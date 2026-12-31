// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-simple",
  label: "Parking sign simple",
  group: "Car parts",
  story: "A free spot",
  color: "#4A90FF",
  accent: "#7C8DB5",
  body: "metal",
  size: 1,
  simple: "parking-sign",
  line: `<g data-part="all"><g data-part="sign"><path class="s" d="M13.5 4.5 H34.5 A5 5 0 0 1 39.5 9.5 V28.5 A5 5 0 0 1 34.5 33.5 H13.5 A5 5 0 0 1 8.5 28.5 V9.5 A5 5 0 0 1 13.5 4.5 Z"/><path d="M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5"/></g><g data-part="pole"><path d="M24 33.5 V43.5"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="sign"><path class="b" d="M13.5 4.5 H34.5 A5 5 0 0 1 39.5 9.5 V28.5 A5 5 0 0 1 34.5 33.5 H13.5 A5 5 0 0 1 8.5 28.5 V9.5 A5 5 0 0 1 13.5 4.5 Z"/><path class="ko i" d="M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5"/></g><g data-part="pole"><path class="i" d="M24 33.5 V43.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="sign"><path d="M13.5 4.5 H34.5 A5 5 0 0 1 39.5 9.5 V28.5 A5 5 0 0 1 34.5 33.5 H13.5 A5 5 0 0 1 8.5 28.5 V9.5 A5 5 0 0 1 13.5 4.5 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M20.5 26.5 V12 H25 A4.6 4.6 0 0 1 25 21.2 H20.5" fill="none" stroke="#fff"/></g><g data-part="pole"><path d="M24 33.5 V43.5" fill="none" stroke="#4A90FF"/></g></g></g></svg>`,
  parts: {all: null, sign: "all", pole: "all"},
  motion: [{verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "clink"}],
};
