// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "syringe-off-simple",
  label: "Syringe off simple",
  group: "Health actions",
  story: "Plunger pushes, line strikes it out",
  color: "#2EC4B6",
  accent: "#FF5263",
  body: "glass",
  size: 0.2,
  simple: "syringe-off",
  line: `<g data-part="base"><path class="s" d="M14.39 23.71 L9.15 28.95 L16.27 36.07 L19.05 38.85 L24.29 33.61"/><path d="M7.03 40.97 L14.1 33.9 M22.23 10.92 L37.08 25.77"/><path d="M29.66 18.34 L38.14 9.86 M33.9 5.62 L42.38 14.1"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24.71 13.39 L9.15 28.95 L19.05 38.85 L34.61 23.29"/><path class="i" d="M7.03 40.97 L14.1 33.9"/><path class="i" d="M22.23 10.92 L24.99 13.68"/><path class="i" d="M34.66 23.35 L37.08 25.77"/><path class="i" d="M29.66 18.34 L38.14 9.86"/><path class="i" d="M33.9 5.62 L42.38 14.1"/><path class="ko i" d="M24.99 13.68 L34.66 23.35"/><path class="ko i" d="M17.28 20.82 L27.18 30.72"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24.71 13.39 L9.15 28.95 L19.05 38.85 L34.61 23.29" fill="#2EC4B6" stroke="#2EC4B6"/><path d="M7.03 40.97 L14.1 33.9" fill="none" stroke="#2EC4B6"/><path d="M22.23 10.92 L24.99 13.68" fill="none" stroke="#2EC4B6"/><path d="M34.66 23.35 L37.08 25.77" fill="none" stroke="#2EC4B6"/><path d="M29.66 18.34 L38.14 9.86" fill="none" stroke="#2EC4B6"/><path d="M33.9 5.62 L42.38 14.1" fill="none" stroke="#2EC4B6"/><path d="M24.99 13.68 L34.66 23.35" fill="none" stroke="#fff"/><path d="M17.28 20.82 L27.18 30.72" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-1.6, 1.6], hold: 50, sfx: "squish", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
