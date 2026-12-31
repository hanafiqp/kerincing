// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ruler-simple",
  label: "Ruler simple",
  group: "Editing & text",
  story: "Ruler twangs on the desk edge",
  color: "#F2B544",
  simple: "ruler",
  line: `<g data-part="ruler"><path class="s" d="M5.26 30.72 L30.72 5.26 C31.89 4.09 33.79 4.09 34.96 5.26 L42.74 13.04 C43.91 14.21 43.91 16.11 42.74 17.28 L17.28 42.74 C16.11 43.91 14.21 43.91 13.04 42.74 L5.26 34.96 C4.09 33.79 4.09 31.89 5.26 30.72 Z"/><path d="M10.56 25.41 L15.51 30.36 M17.99 17.99 L22.94 22.94 M25.41 10.56 L30.36 15.51"/></g>`,
  glyph: `<g data-part="ruler"><path class="b" d="M5.26 30.72 L30.72 5.26 C31.89 4.09 33.79 4.09 34.96 5.26 L42.74 13.04 C43.91 14.21 43.91 16.11 42.74 17.28 L17.28 42.74 C16.11 43.91 14.21 43.91 13.04 42.74 L5.26 34.96 C4.09 33.79 4.09 31.89 5.26 30.72 Z"/><path class="ko i" d="M10.56 25.41 L15.51 30.36"/><path class="ko i" d="M17.99 17.99 L22.94 22.94"/><path class="ko i" d="M25.41 10.56 L30.36 15.51"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ruler"><path d="M5.26 30.72 L30.72 5.26 C31.89 4.09 33.79 4.09 34.96 5.26 L42.74 13.04 C43.91 14.21 43.91 16.11 42.74 17.28 L17.28 42.74 C16.11 43.91 14.21 43.91 13.04 42.74 L5.26 34.96 C4.09 33.79 4.09 31.89 5.26 30.72 Z" fill="#F2B544" stroke="#F2B544"/><path d="M10.56 25.41 L15.51 30.36" fill="none" stroke="#fff"/><path d="M17.99 17.99 L22.94 22.94" fill="none" stroke="#fff"/><path d="M25.41 10.56 L30.36 15.51" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {ruler: null},
  motion: [{verb: "ring", part: "ruler", pivot: [9, 39], style: "swing", amp: 6, cycles: 4, tone: "none", sfx: "boing"}],
};
