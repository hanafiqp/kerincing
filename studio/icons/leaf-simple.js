// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "leaf-simple",
  label: "Leaf simple",
  group: "Weather & nature",
  story: "Leaf flutters on its stem",
  color: "#6CC24A",
  body: "plant",
  size: 0.7,
  simple: "leaf",
  line: `<g data-part="leaf"><path class="s" d="M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z"/><path d="M5.5 43 C10.5 34.5 17.5 27 28 19.5"/></g>`,
  glyph: `<g data-part="leaf"><path class="b" d="M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z"/><path class="i" d="M5.5 43 L7.13 40.37 L8.65 38.16 L10.27 35.99 L12.01 33.85"/><path class="ko i" d="M12.01 33.85 L13.87 31.74 L15.52 30.01 L17.27 28.29 L19.11 26.58 L21.46 24.55 L23.53 22.86 L25.71 21.18 L28 19.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="leaf"><path d="M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z" fill="#6CC24A" stroke="#6CC24A"/><path d="M5.5 43 L7.13 40.37 L8.65 38.16 L10.27 35.99 L12.01 33.85" fill="none" stroke="#6CC24A"/><path d="M12.01 33.85 L13.87 31.74 L15.52 30.01 L17.27 28.29 L19.11 26.58 L21.46 24.55 L23.53 22.86 L25.71 21.18 L28 19.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {leaf: null},
  motion: [{verb: "ring", sfx: "rustle", part: "leaf", pivot: [6.5, 41.5], amp: 12, cycles: 3, tone: "none"}],
};
