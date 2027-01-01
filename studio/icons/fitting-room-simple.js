// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fitting-room-simple",
  label: "Fitting room simple",
  group: "Shopping",
  story: "Curtains swish open, mirror shows",
  color: "#8B5CF6",
  simple: "fitting-room",
  line: `<g data-part="curtainL"><path class="s" d="M8 5.5 H20.5 C20 17 17.5 25 13.5 31 V42.5 H8 Z"/></g><g data-part="curtainR"><path class="s" d="M40 5.5 H27.5 C28 17 30.5 25 34.5 31 V42.5 H40 Z"/></g><path d="M4.5 5.5 H43.5"/>`,
  glyph: `<g data-part="curtainL"><path class="b" d="M8 5.5 H20.5 C20 17 17.5 25 13.5 31 V42.5 H8 Z"/></g><g data-part="curtainR"><path class="b" d="M40 5.5 H27.5 C28 17 30.5 25 34.5 31 V42.5 H40 Z"/></g><path class="i" d="M4.5 5.5 L8 5.5"/><path class="i" d="M20.5 5.5 L27.5 5.5"/><path class="i" d="M40 5.5 L43.5 5.5"/><path class="ko i" d="M8 5.5 L20.5 5.5"/><path class="ko i" d="M27.5 5.5 L40 5.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="curtainL"><path d="M8 5.5 H20.5 C20 17 17.5 25 13.5 31 V42.5 H8 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><g data-part="curtainR"><path d="M40 5.5 H27.5 C28 17 30.5 25 34.5 31 V42.5 H40 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><path d="M4.5 5.5 L8 5.5" fill="none" stroke="#8B5CF6"/><path d="M20.5 5.5 L27.5 5.5" fill="none" stroke="#8B5CF6"/><path d="M40 5.5 L43.5 5.5" fill="none" stroke="#8B5CF6"/><path d="M8 5.5 L20.5 5.5" fill="none" stroke="#fff"/><path d="M27.5 5.5 L40 5.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {curtainL: null, curtainR: null},
  motion: [{verb: "open", sfx: "swoosh", part: "curtainL", hinge: [7.5, 24], mode: "fold", axis: "x", fold: 0.28, hold: 520, material: "soft"}, {verb: "open", sfx: "none", part: "curtainR", hinge: [40.5, 24], mode: "fold", axis: "x", fold: 0.28, hold: 520, material: "soft"}],
};
