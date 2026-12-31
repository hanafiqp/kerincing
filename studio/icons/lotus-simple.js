// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lotus-simple",
  label: "Lotus simple",
  group: "Plants",
  story: "Folds and springs back",
  color: "#FF5C93",
  accent: "#D93F7F",
  body: "plant",
  size: 0.2,
  simple: "lotus",
  line: `<g data-part="side"><path class="s" d="M24 38.5c-9 0-17-4.5-19-14 5-1 9.5 0 12.5 2.5-1-7 1.5-13.5 6.5-18.5 5 5 7.5 11.5 6.5 18.5 3-2.5 7.5-3.5 12.5-2.5-2 9.5-10 14-19 14Z"/></g>`,
  glyph: `<g data-part="side"><path class="b" d="M24 38.5c-9 0-17-4.5-19-14 5-1 9.5 0 12.5 2.5-1-7 1.5-13.5 6.5-18.5 5 5 7.5 11.5 6.5 18.5 3-2.5 7.5-3.5 12.5-2.5-2 9.5-10 14-19 14Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="side"><path d="M24 38.5c-9 0-17-4.5-19-14 5-1 9.5 0 12.5 2.5-1-7 1.5-13.5 6.5-18.5 5 5 7.5 11.5 6.5 18.5 3-2.5 7.5-3.5 12.5-2.5-2 9.5-10 14-19 14Z" fill="#FF5C93" stroke="#FF5C93"/></g></g></svg>`,
  parts: {side: null},
  motion: [{verb: "open", part: "side", hinge: [24, 38.5], mode: "fold", fold: 0.75, hold: 120, sfx: "flute"}],
};
