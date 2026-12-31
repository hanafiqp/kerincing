// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "checkbox-simple",
  label: "Checkbox simple",
  group: "Form controls",
  story: "Check wipes in and the box clicks",
  color: "#2FBF71",
  body: "ui",
  size: 0.5,
  simple: "checkbox",
  line: `<g data-part="box"><path class="s" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/><g data-part="check"><path d="M15 24.5 L21.5 31 L33.5 17.5"/></g></g>`,
  glyph: `<g data-part="box"><path class="b" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/><g data-part="check"><path class="ko i" d="M15 24.5 L21.5 31 L33.5 17.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z" fill="#2FBF71" stroke="#2FBF71"/><g data-part="check"><path d="M15 24.5 L21.5 31 L33.5 17.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {box: null, check: "box"},
  motion: [{verb: "open", part: "check", hinge: [12, 24], mode: "fold", axis: "x", fold: 0, hold: 160, sfx: "success"}, {verb: "press", part: "box", depth: 1.6, delay: 460, sfx: "none"}],
};
