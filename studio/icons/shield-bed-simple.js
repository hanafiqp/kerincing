// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-bed-simple",
  label: "Shield bed simple",
  group: "Locks & keys",
  story: "Shield takes a hit, springs give",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-bed",
  line: `<g data-part="shield"><path class="s n" d="M21.79 38.13 L20 38.88 L17.34 37.71 L14.89 36.27 L12.67 34.59 L11.02 33 L9.58 31.25 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.73 23.21 L33.35 25.08 L32.52 24.76 L31.45 23.98 L30.4 23.55 L29.34 23.29 L28.33 23.28 L27.31 23.35 L26.32 23.56 L24.62 24.48 L23.87 25.09 L22.79 26.68 L22.4 27.57 L22.16 28.52 L22.03 30.49 L22.01 33.2 L22.07 34.89 L22.01 36.5 L22.1 37.31 Z"/><path d="M21.79 38.13 L20 38.88 L18.65 38.33 L17.34 37.71 L16.09 37.02 L15.08 36.4 L13.93 35.6 L13.02 34.89 L11.98 33.97 L11.18 33.17 L10.27 32.15 L9.58 31.25 L8.94 30.32 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 21.01 L33.87 22 L33.73 23.21 L33.56 24.16 L33.29 25.3"/></g><g data-part="mark"><path d="M28.4 29.6 V44.6 M28.4 40.6 H44.8 V44.6 M44.8 40.6 V37.8 A3.4 3.4 0 0 0 41.4 34.4 H34.6 V40.6"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M28.4 29.6 V44.6"/><path class="gap i" d="M28.4 40.6 H44.8 V44.6"/><path class="gap i" d="M44.8 40.6 V37.8 A3.4 3.4 0 0 0 41.4 34.4 H34.6 V40.6"/><g data-part="mark"><path class="i" d="M28.4 29.6 V44.6"/><path class="i" d="M28.4 40.6 H44.8 V44.6"/><path class="i" d="M44.8 40.6 V37.8 A3.4 3.4 0 0 0 41.4 34.4 H34.6 V40.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M28.4 29.6 V44.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.4 40.6 H44.8 V44.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M44.8 40.6 V37.8 A3.4 3.4 0 0 0 41.4 34.4 H34.6 V40.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.4 29.6 V44.6" fill="none" stroke="#6C8CFF"/><path d="M28.4 40.6 H44.8 V44.6" fill="none" stroke="#6C8CFF"/><path d="M44.8 40.6 V37.8 A3.4 3.4 0 0 0 41.4 34.4 H34.6 V40.6" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "press", depth: 1.8, sfx: "boing", delay: 150}],
};
