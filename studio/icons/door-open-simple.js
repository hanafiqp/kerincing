// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-open-simple",
  label: "Door open simple",
  group: "Home & furniture",
  story: "Folds and springs back",
  color: "#4A90FF",
  accent: "#9AA9C9",
  body: "wood",
  size: 3,
  simple: "door-open",
  line: `<g data-part="leaf"><path class="s" d="M10 42 V9.5 L27 5 V42"/><circle class="pt" cx="19.5" cy="25" r="2.4"/></g><g data-part="frame"><path d="M27 9 H34 A4 4 0 0 1 38 13 V42"/></g><g data-part="floor"><path d="M5 42 H43"/></g>`,
  glyph: `<g data-part="leaf"><path class="b" d="M10 42 V9.5 L27 5 V42"/><circle class="ko pt" cx="19.5" cy="25" r="2.4"/></g><g data-part="frame"><path class="i" d="M27 9 H34 A4 4 0 0 1 38 13 V42"/></g><g data-part="floor"><path class="i" d="M5 42 H43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="leaf"><path d="M10 42 V9.5 L27 5 V42" fill="#4A90FF" stroke="#4A90FF"/><circle cx="19.5" cy="25" r="2.4" fill="#fff"/></g><g data-part="frame"><path d="M27 9 H34 A4 4 0 0 1 38 13 V42" fill="none" stroke="#4A90FF"/></g><g data-part="floor"><path d="M5 42 H43" fill="none" stroke="#4A90FF"/></g></g></svg>`,
  parts: {leaf: null, frame: null, floor: null},
  motion: [{verb: "open", part: "leaf", hinge: [10, 26], mode: "fold", axis: "x", fold: 0.7, hold: 350, sfx: "squeak"}],
};
