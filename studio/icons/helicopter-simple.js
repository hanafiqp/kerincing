// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "helicopter-simple",
  label: "Helicopter simple",
  group: "Vehicles",
  story: "Folds and springs back, then slides out and back",
  color: "#FFB627",
  simple: "helicopter",
  line: `<g data-part="heli"><path class="s" d="M20 15 H30 C38 15 43.5 20.5 43.5 27 C43.5 31 41 33 37 33 H27 C21.5 33 18 29 16 24.5 L4.5 21 V13"/><g data-part="rotor"><path d="M14 6 H43"/></g><path d="M28.5 6 V15 M31 15 V24.5 H43 M26 33 V42 M36.5 33 V42 M19 42 H42"/></g>`,
  glyph: `<g data-part="heli"><path class="b" d="M20 15 H30 C38 15 43.5 20.5 43.5 27 C43.5 31 41 33 37 33 H27 C21.5 33 18 29 16 24.5 L4.5 21 V13"/><g data-part="rotor"><path class="i" d="M14 6 H43"/></g><path class="i" d="M28.5 6 V15"/><path class="i" d="M26 33 V42"/><path class="i" d="M36.5 33 V42"/><path class="i" d="M19 42 H42"/><path class="ko i" d="M31 15 V24.5 H43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heli"><path d="M20 15 H30 C38 15 43.5 20.5 43.5 27 C43.5 31 41 33 37 33 H27 C21.5 33 18 29 16 24.5 L4.5 21 V13" fill="#FFB627" stroke="#FFB627"/><g data-part="rotor"><path d="M14 6 H43" fill="none" stroke="#FFB627"/></g><path d="M28.5 6 V15" fill="none" stroke="#FFB627"/><path d="M26 33 V42" fill="none" stroke="#FFB627"/><path d="M36.5 33 V42" fill="none" stroke="#FFB627"/><path d="M19 42 H42" fill="none" stroke="#FFB627"/><path d="M31 15 V24.5 H43" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {heli: null, rotor: "heli"},
  motion: [{verb: "open", part: "rotor", hinge: [28.5, 6], mode: "fold", axis: "x", fold: 0.5, hold: 520, material: "soft", sfx: "rotor"}, {verb: "slide", part: "heli", by: [0, -2], hold: 450, material: "none", delay: 200}],
};
