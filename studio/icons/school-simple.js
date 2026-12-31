// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-simple",
  label: "School simple",
  group: "Buildings",
  story: "Sways",
  color: "#FFB627",
  simple: "school",
  line: `<path class="s" d="M13 27 H5 V42 H43 V27 H35"/><path class="s" d="M13 42 V22.5 L24 14 L35 22.5 V42"/><g data-part="flag"><path d="M24 14 V4.5 L31 7 L24 9.5"/></g><path d="M24 42 V34"/><circle class="pt" cx="24" cy="24.5" r="2.4"/>`,
  glyph: `<path class="b" d="M13 27 H5 V42 H43 V27 H35"/><path class="gap b" d="M13 42 V22.5 L24 14 L35 22.5 V42"/><path class="b" d="M13 42 V22.5 L24 14 L35 22.5 V42"/><g data-part="flag"><path class="i" d="M24 14 V4.5 L31 7 L24 9.5"/></g><path class="ko i" d="M24 42 V34"/><circle class="ko pt" cx="24" cy="24.5" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 27 H5 V42 H43 V27 H35" fill="#FFB627" stroke="#FFB627"/><path d="M13 42 V22.5 L24 14 L35 22.5 V42" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M13 42 V22.5 L24 14 L35 22.5 V42" fill="#FFB627" stroke="#FFB627"/><g data-part="flag"><path d="M24 14 V4.5 L31 7 L24 9.5" fill="none" stroke="#FFB627"/></g><path d="M24 42 V34" fill="none" stroke="#fff"/><circle cx="24" cy="24.5" r="2.4" fill="#fff"/></g></svg>`,
  parts: {flag: null},
  motion: [{verb: "ring", part: "flag", pivot: [24, 14], style: "swing", amp: 10, cycles: 3, pitch: 988}],
};
