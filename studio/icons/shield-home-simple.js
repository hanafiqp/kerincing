// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-home-simple",
  label: "Shield home simple",
  group: "Locks & keys",
  story: "Shield takes a hit, house hops",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-home",
  line: `<g data-part="shield"><path class="s n" d="M22.23 37.92 L20 38.88 L17.77 37.92 L15.68 36.78 L13.38 35.18 L11.33 33.33 L9.58 31.25 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.8 22.73 L33.12 23.43 L31.81 24.47 L29.05 27.06 L27.42 28.45 L25.24 30.51 L23.95 31.61 L22.97 32.99 L22.69 33.77 L22.25 35.4 L22.2 36.24 L22.31 37.08 Z"/><path d="M22.44 37.82 L21.35 38.33 L20 38.88 L17.77 37.92 L15.88 36.9 L14.69 36.14 L13.56 35.32 L12.49 34.44 L11.66 33.66 L10.71 32.66 L9.85 31.61 L9.06 30.51 L8.47 29.54 L7.64 27.92 L6.98 26.2 L6.49 24.39 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.89 21.75 L33.77 22.97"/></g><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36"/><path d="M31 35 V44.4 H42 V35"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z"/><path class="gap i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="gap i" d="M31 35 V44.4 H42 V35"/><g data-part="mark"><path class="i" d="M28.6 36 L36.5 28.8 L44.4 36"/><path class="i" d="M31 35 V44.4 H42 V35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.5 28.8 L44.4 36 L42 44.4 H31 L28.6 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.6 36 L36.5 28.8 L44.4 36" fill="none" stroke="#6C8CFF"/><path d="M31 35 V44.4 H42 V35" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "knock", origin: "50% 100%", delay: 150}],
};
