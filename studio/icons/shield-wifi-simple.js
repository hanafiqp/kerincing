// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-wifi-simple",
  label: "Shield wifi simple",
  group: "Locks & keys",
  story: "Shield takes a hit, waves pulse",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-wifi",
  line: `<g data-part="shield"><path class="s n" d="M23.08 37.49 L21.79 38.13 L20 38.88 L17.77 37.92 L15.68 36.78 L13.74 35.46 L11.98 33.97 L10.71 32.66 L9.58 31.25 L8.58 29.74 L7.93 28.54 L7.21 26.85 L6.65 25.08 L6.27 23.21 L6.11 21.75 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.73 23.21 L30.62 24.07 L27.63 25.43 L24.89 27.38 L23.11 29.26 L22.59 29.96 L22.01 31.6 L21.82 33.33 L22.23 35.1 L23.03 36.75 Z"/><path d="M23.29 37.37 L21.79 38.13 L20 38.88 L18.65 38.33 L17.56 37.82 L16.09 37.02 L14.89 36.27 L13.56 35.32 L12.49 34.44 L11.33 33.33 L10.42 32.32 L9.58 31.25 L8.82 30.12 L7.83 28.33 L7.13 26.64 L6.59 24.85 L6.23 22.97 L6.11 21.75 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.89 21.75 L33.73 23.21"/></g><g data-part="mark"><path d="M28.2 33 C33 28.2 40 28.2 44.8 33"/><path d="M32.6 38.6 C34.8 36.4 38.2 36.4 40.4 38.6"/><circle class="pt" cx="36.5" cy="43.7" r="2.2"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M28.2 33 C33 28.2 40 28.2 44.8 33 L36.5 43.7 Z"/><path class="gap i" d="M28.2 33 C33 28.2 40 28.2 44.8 33"/><path class="gap i" d="M32.6 38.6 C34.8 36.4 38.2 36.4 40.4 38.6"/><path class="gap b" d="M38.7 43.7 A2.2 2.2 0 0 1 36.5 45.9 A2.2 2.2 0 0 1 34.3 43.7 A2.2 2.2 0 0 1 36.5 41.5 A2.2 2.2 0 0 1 38.7 43.7 Z"/><g data-part="mark"><path class="i" d="M28.2 33 C33 28.2 40 28.2 44.8 33"/><path class="i" d="M32.6 38.6 C34.8 36.4 38.2 36.4 40.4 38.6"/><circle class="pt" cx="36.5" cy="43.7" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M28.2 33 C33 28.2 40 28.2 44.8 33 L36.5 43.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.2 33 C33 28.2 40 28.2 44.8 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M32.6 38.6 C34.8 36.4 38.2 36.4 40.4 38.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.7 43.7 A2.2 2.2 0 0 1 36.5 45.9 A2.2 2.2 0 0 1 34.3 43.7 A2.2 2.2 0 0 1 36.5 41.5 A2.2 2.2 0 0 1 38.7 43.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.2 33 C33 28.2 40 28.2 44.8 33" fill="none" stroke="#6C8CFF"/><path d="M32.6 38.6 C34.8 36.4 38.2 36.4 40.4 38.6" fill="none" stroke="#6C8CFF"/><circle cx="36.5" cy="43.7" r="2.2" fill="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "pop", scale: 1.2, origin: "50% 90%", beats: 2, gap: 170, sfx: "signal", delay: 150}],
};
