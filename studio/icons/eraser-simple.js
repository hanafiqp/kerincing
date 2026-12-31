// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "eraser-simple",
  label: "Eraser simple",
  group: "Editing & text",
  story: "Shakes",
  color: "#FF7EA6",
  accent: "#5BA8FF",
  simple: "eraser",
  line: `<g data-part="eraser"><path class="s" d="M7.38 23.97 L26.47 4.88 C28.04 3.32 30.57 3.32 32.13 4.88 L40.62 13.37 C42.18 14.93 42.18 17.46 40.62 19.03 L21.53 38.12 C19.96 39.68 17.43 39.68 15.87 38.12 L7.38 29.63 C5.82 28.07 5.82 25.54 7.38 23.97 Z"/><path d="M14.1 17.26 L28.24 31.4"/></g><path d="M27 42 H43"/>`,
  glyph: `<g data-part="eraser"><path class="b" d="M7.38 23.97 L26.47 4.88 C28.04 3.32 30.57 3.32 32.13 4.88 L40.62 13.37 C42.18 14.93 42.18 17.46 40.62 19.03 L21.53 38.12 C19.96 39.68 17.43 39.68 15.87 38.12 L7.38 29.63 C5.82 28.07 5.82 25.54 7.38 23.97 Z"/><path class="ko i" d="M14.1 17.26 L28.24 31.4"/></g><path class="i" d="M27 42 H43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="eraser"><path d="M7.38 23.97 L26.47 4.88 C28.04 3.32 30.57 3.32 32.13 4.88 L40.62 13.37 C42.18 14.93 42.18 17.46 40.62 19.03 L21.53 38.12 C19.96 39.68 17.43 39.68 15.87 38.12 L7.38 29.63 C5.82 28.07 5.82 25.54 7.38 23.97 Z" fill="#FF7EA6" stroke="#FF7EA6"/><path d="M14.1 17.26 L28.24 31.4" fill="none" stroke="#fff"/></g><path d="M27 42 H43" fill="none" stroke="#FF7EA6"/></g></svg>`,
  parts: {eraser: null},
  motion: [{verb: "ring", part: "eraser", pivot: [19, 38], style: "rattle", amp: 5, tone: "none", sfx: "rasp"}],
};
