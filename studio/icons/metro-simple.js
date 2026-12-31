// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "metro-simple",
  label: "Metro simple",
  group: "Vehicles",
  story: "Headlights flash, metro rushes in",
  color: "#22B8CF",
  simple: "metro",
  line: `<path class="s" d="M4.5 42.5 V24 A19.5 19.5 0 0 1 43.5 24 V42.5"/><g data-part="train"><path class="s lt" d="M19 13.5 H29 A5 5 0 0 1 34 18.5 V30.5 A5 5 0 0 1 29 35.5 H19 A5 5 0 0 1 14 30.5 V18.5 A5 5 0 0 1 19 13.5 Z"/><path d="M14 24 H34 M18.5 35.5 L15 42.5 M29.5 35.5 L33 42.5"/><g data-part="lamps"><circle class="pt" cx="20" cy="29.8" r="2.1"/><circle class="pt" cx="28" cy="29.8" r="2.1"/></g></g>`,
  glyph: `<path class="b" d="M4.5 42.5 V24 A19.5 19.5 0 0 1 43.5 24 V42.5 Z"/><g data-part="train"><g data-part="lamps"><circle class="ko pt" cx="20" cy="29.8" r="2.1"/><circle class="ko pt" cx="28" cy="29.8" r="2.1"/></g><path class="ko i" d="M19 13.5 H29 A5 5 0 0 1 34 18.5 V30.5 A5 5 0 0 1 29 35.5 H19 A5 5 0 0 1 14 30.5 V18.5 A5 5 0 0 1 19 13.5 Z"/><path class="ko i" d="M14 24 H34"/><path class="ko i" d="M18.5 35.5 L15 42.5"/><path class="ko i" d="M29.5 35.5 L33 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42.5 V24 A19.5 19.5 0 0 1 43.5 24 V42.5 Z" fill="#22B8CF" stroke="#22B8CF"/><g data-part="train"><g data-part="lamps"><circle cx="20" cy="29.8" r="2.1" fill="#fff"/><circle cx="28" cy="29.8" r="2.1" fill="#fff"/></g><path d="M19 13.5 H29 A5 5 0 0 1 34 18.5 V30.5 A5 5 0 0 1 29 35.5 H19 A5 5 0 0 1 14 30.5 V18.5 A5 5 0 0 1 19 13.5 Z" fill="none" stroke="#fff"/><path d="M14 24 H34" fill="none" stroke="#fff"/><path d="M18.5 35.5 L15 42.5" fill="none" stroke="#fff"/><path d="M29.5 35.5 L33 42.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {train: null, lamps: "train"},
  motion: [{verb: "pop", sfx: "train", part: "train", scale: 1.1, origin: "50% 100%", tone: "none"}, {verb: "light", glow: "lamps", blink: 2, hold: 260, tone: "none"}],
};
