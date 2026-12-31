// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-simple",
  label: "Towel stack simple",
  group: "Housekeeping",
  story: "Top towel unfolds, flops back",
  color: "#F06595",
  simple: "towel-stack",
  line: `<g data-part="fold"><path class="s" d="M13 24 A8.5 8.5 0 0 1 13 7 H35 A8.5 8.5 0 0 1 35 24 Z"/><path d="M18 15.5 H43"/></g><path class="s" d="M35 24 A8.5 8.5 0 0 1 35 41 H13 A8.5 8.5 0 0 1 13 24"/><path d="M18 32.5 H43"/>`,
  glyph: `<g data-part="fold"><path class="b" d="M13 24 A8.5 8.5 0 0 1 13 7 H35 A8.5 8.5 0 0 1 35 24 Z"/><path class="ko i" d="M18 15.5 H43"/></g><path class="b" d="M35 24 A8.5 8.5 0 0 1 35 41 H13 A8.5 8.5 0 0 1 13 24"/><path class="ko i" d="M18 32.5 H43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="fold"><path d="M13 24 A8.5 8.5 0 0 1 13 7 H35 A8.5 8.5 0 0 1 35 24 Z" fill="#F06595" stroke="#F06595"/><path d="M18 15.5 H43" fill="none" stroke="#fff"/></g><path d="M35 24 A8.5 8.5 0 0 1 35 41 H13 A8.5 8.5 0 0 1 13 24" fill="#F06595" stroke="#F06595"/><path d="M18 32.5 H43" fill="none" stroke="#fff"/></g></svg>`,
  parts: {fold: null},
  motion: [{verb: "open", part: "fold", hinge: [24, 24], mode: "fold", fold: 0.7, hold: 360, material: "soft"}],
};
