// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-simple",
  label: "Cutlery simple",
  group: "Restaurant & bar",
  story: "Fork and knife tip in and clink",
  color: "#4C9BF5",
  simple: "cutlery",
  line: `<g data-part="fork"><path class="liq" d="M9 6v9.5a6.5 6.5 0 0 0 13 0V6 M15.5 6v36"/></g><g data-part="knife"><path class="liq" d="M36.5 42V6c-5.3 2.6-8 8-8 15.5V28h8"/></g>`,
  glyph: `<g data-part="fork"><path class="i o" d="M9 6v9.5a6.5 6.5 0 0 0 13 0V6"/><path class="i o" d="M15.5 6v36"/></g><g data-part="knife"><path class="i o" d="M36.5 42V6c-5.3 2.6-8 8-8 15.5V28h8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="fork"><path d="M9 6v9.5a6.5 6.5 0 0 0 13 0V6" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M15.5 6v36" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><g data-part="knife"><path d="M36.5 42V6c-5.3 2.6-8 8-8 15.5V28h8" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g></g></svg>`,
  parts: {fork: null, knife: null},
  motion: [{verb: "ring", part: "fork", pivot: [15.5, 43], amp: 4, cycles: 2, pitch: 2794}, {verb: "ring", part: "knife", pivot: [36.5, 43], amp: 4, cycles: 2, tone: "none"}],
};
