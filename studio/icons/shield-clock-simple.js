// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-clock-simple",
  label: "Shield clock simple",
  group: "Money actions",
  story: "Shield takes a hit, hands tick",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-clock",
  line: `<g data-part="shield"><path class="s n" d="M20 38.88 L17.77 37.92 L16.09 37.02 L14.12 35.74 L12.67 34.59 L11.02 33 L9.85 31.61 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.65 25.08 L6.35 23.69 L6.15 22.25 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 19.27 L32.91 19.84 L31.85 20.03 L29.79 20.62 L27.82 21.49 L26.89 22.03 L25.15 23.29 L23.61 24.79 L22.92 25.61 L21.72 27.4 L21.22 28.35 L20.43 30.34 L20.13 31.38 L19.92 32.43 L19.71 34.57 L19.8 36.72 L19.95 37.78 Z"/><path d="M20 38.88 L17.99 38.03 L16.09 37.02 L14.31 35.88 L12.67 34.59 L11.18 33.17 L9.85 31.61 L8.7 29.93 L7.83 28.33 L7.21 26.85 L6.71 25.3 L6.35 23.69 L6.15 22.25 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 19.51"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#6C8CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#6C8CFF"/></g></g></g></svg>`,
  parts: {shield: null, mark: null, hands: "mark"},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "spin", part: "hands", pivot: [24.9, 24.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
