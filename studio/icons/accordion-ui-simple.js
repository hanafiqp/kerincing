// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "accordion-ui-simple",
  label: "Accordion panel simple",
  group: "Layout",
  story: "Section folds shut, then drops open",
  color: "#6CC24A",
  body: "ui",
  size: 1.2,
  simple: "accordion-ui",
  line: `<g data-part="panel"><path class="s" d="M10 5 H38 A5 5 0 0 1 43 10 V21 A5 5 0 0 1 38 26 H10 A5 5 0 0 1 5 21 V10 A5 5 0 0 1 10 5 Z"/></g><g data-part="arrow"><path d="M18.5 13.5 L24 18.5 L29.5 13.5"/></g><g data-part="second"><path d="M6 34.5 H42 M6 43 H42"/></g>`,
  glyph: `<g data-part="panel"><path class="b" d="M10 5 H38 A5 5 0 0 1 43 10 V21 A5 5 0 0 1 38 26 H10 A5 5 0 0 1 5 21 V10 A5 5 0 0 1 10 5 Z"/></g><g data-part="arrow"><path class="ko i" d="M18.5 13.5 L24 18.5 L29.5 13.5"/></g><g data-part="second"><path class="i" d="M6 34.5 H42"/><path class="i" d="M6 43 H42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="panel"><path d="M10 5 H38 A5 5 0 0 1 43 10 V21 A5 5 0 0 1 38 26 H10 A5 5 0 0 1 5 21 V10 A5 5 0 0 1 10 5 Z" fill="#6CC24A" stroke="#6CC24A"/></g><g data-part="arrow"><path d="M18.5 13.5 L24 18.5 L29.5 13.5" fill="none" stroke="#fff"/></g><g data-part="second"><path d="M6 34.5 H42" fill="none" stroke="#6CC24A"/><path d="M6 43 H42" fill="none" stroke="#6CC24A"/></g></g></svg>`,
  parts: {panel: null, arrow: null, second: null},
  motion: [{verb: "open", part: "panel", hinge: [24, 15.6], mode: "fold", axis: "y", fold: 0, hold: 260, sfx: "stepdown"}, {verb: "open", part: "second", hinge: [24, 36], angle: 0, lift: [0, -13], hold: 260, sfx: "none"}, {verb: "open", part: "arrow", hinge: [36, 11.3], angle: 180, hold: 260, sfx: "none"}],
};
