// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "syringe-simple",
  label: "Syringe simple",
  group: "Health",
  story: "Slides out and back",
  color: "#2EC4B6",
  accent: "#7A86A8",
  simple: "syringe",
  line: `<path class="s" d="M24.71 13.39 L9.15 28.95 L19.05 38.85 L34.61 23.29"/><path d="M7.03 40.97 L14.1 33.9 M22.23 10.92 L37.08 25.77"/><g data-part="plunger"><path d="M29.66 18.34 L38.14 9.86 M33.9 5.62 L42.38 14.1 M17.28 20.82 L27.18 30.72"/></g>`,
  glyph: `<path class="b" d="M24.71 13.39 L9.15 28.95 L19.05 38.85 L34.61 23.29"/><path class="i" d="M7.03 40.97 L14.1 33.9"/><path class="i" d="M22.23 10.92 L24.99 13.68"/><path class="i" d="M34.66 23.35 L37.08 25.77"/><g data-part="plunger"><path class="i" d="M29.66 18.34 L38.14 9.86"/><path class="i" d="M33.9 5.62 L42.38 14.1"/><path class="ko i" d="M17.28 20.82 L27.18 30.72"/></g><path class="ko i" d="M24.99 13.68 L34.66 23.35"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M24.71 13.39 L9.15 28.95 L19.05 38.85 L34.61 23.29" fill="#2EC4B6" stroke="#2EC4B6"/><path d="M7.03 40.97 L14.1 33.9" fill="none" stroke="#2EC4B6"/><path d="M22.23 10.92 L24.99 13.68" fill="none" stroke="#2EC4B6"/><path d="M34.66 23.35 L37.08 25.77" fill="none" stroke="#2EC4B6"/><g data-part="plunger"><path d="M29.66 18.34 L38.14 9.86" fill="none" stroke="#2EC4B6"/><path d="M33.9 5.62 L42.38 14.1" fill="none" stroke="#2EC4B6"/><path d="M17.28 20.82 L27.18 30.72" fill="none" stroke="#fff"/></g><path d="M24.99 13.68 L34.66 23.35" fill="none" stroke="#fff"/></g></svg>`,
  parts: {plunger: null},
  motion: [{verb: "slide", part: "plunger", by: [-3, 3], hold: 420, material: "none", sfx: "pop"}],
};
