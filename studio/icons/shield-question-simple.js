// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-question-simple",
  label: "Shield question simple",
  group: "Money actions",
  story: "Shield takes a hit, question tilts",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-question",
  line: `<g data-part="shield"><path class="s n" d="M26.62 35.18 L25.11 36.27 L23.5 37.26 L21.79 38.13 L20 38.88 L18.21 38.13 L16.92 37.49 L14.5 36.01 L13.02 34.89 L11.98 33.97 L10.13 31.97 L8.82 30.12 L7.74 28.12 L6.91 25.98 L6.35 23.69 L6.15 22.25 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.21 21.01 L31 22 L29.69 22.91 L28.05 24.62 L27.58 25.23 L26.84 26.57 L26.1 28.66 L25.84 30.78 L25.88 32.14 L26.08 33.42 L26.62 34.65 Z"/><path d="M26.62 35.18 L25.11 36.27 L23.5 37.26 L21.79 38.13 L20 38.88 L18.43 38.23 L17.13 37.6 L15.68 36.78 L14.5 36.01 L13.2 35.03 L12.15 34.13 L11.02 33 L10.13 31.97 L9.44 31.07 L8.82 30.12 L8.25 29.14 L7.74 28.12 L7.29 27.07 L6.91 25.98 L6.59 24.85 L6.35 23.69 L6.15 22.25 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5"/></g><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#6C8CFF"/><circle cx="36.5" cy="43.6" r="2.3" fill="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};
