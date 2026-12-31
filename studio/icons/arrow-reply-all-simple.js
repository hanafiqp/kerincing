// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-reply-all-simple",
  label: "Arrow reply all simple",
  group: "Arrow ways",
  story: "Answers everyone at once",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "arrow-reply-all",
  line: `<g data-part="tail"><path class="liq" d="M13.4 9.6 L5.56 18.09 Q3.8 20 5.56 21.91 L13.4 30.4"/></g><g data-part="arrow"><path class="liq" d="M43 41 L42.5 35.98 Q42 31 39 27 L38.56 26.42 Q36 23 32 21.5 Q28 20 23.73 20 L15.6 20 M25.2 10.4 L15.6 20 L25.2 29.6"/></g>`,
  glyph: `<g data-part="tail"><path class="i o" d="M13.4 9.6 L5.56 18.09 Q3.8 20 5.56 21.91 L13.4 30.4"/></g><g data-part="arrow"><path class="i o" d="M43 41 L42.5 35.98 Q42 31 39 27 L38.56 26.42 Q36 23 32 21.5 Q28 20 23.73 20 L15.6 20"/><path class="i o" d="M25.2 10.4 L15.6 20 L25.2 29.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tail"><path d="M13.4 9.6 L5.56 18.09 Q3.8 20 5.56 21.91 L13.4 30.4" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="arrow"><path d="M43 41 L42.5 35.98 Q42 31 39 27 L38.56 26.42 Q36 23 32 21.5 Q28 20 23.73 20 L15.6 20" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M25.2 10.4 L15.6 20 L25.2 29.6" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {tail: null, arrow: null},
  motion: [{verb: "slide", part: "tail", by: [-2, 0], hold: 90, sfx: "none"}, {verb: "slide", part: "arrow", by: [-3, 0], hold: 120, sfx: "leap"}],
};
