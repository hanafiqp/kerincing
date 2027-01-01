// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sofa-heart-simple",
  label: "Sofa heart simple",
  group: "Room & key actions",
  story: "Cushions sink, heart beats",
  color: "#4C7DF0",
  accent: "#FF5C93",
  body: "cloth",
  size: 2.6,
  simple: "sofa-heart",
  line: `<g data-part="base"><path class="s" d="M29.06 25.8 L12.2 25.8 L12.2 22.72 L12.08 21.74 L11.85 21.03 L11.49 20.38 L11.19 19.99 L10.65 19.47 L9.82 18.95 L9.12 18.69 L8.39 18.56 L7.65 18.56 L6.68 18.76 L6 19.06 L5.39 19.47 L4.85 19.99 L4.55 20.38 L4.19 21.03 L3.96 21.74 L3.87 22.23 L3.85 29.12 L3.97 29.83 L4.23 30.5 L4.48 30.91 L4.79 31.28 L5.33 31.76 L5.74 32.01 L6.18 32.2 L6.64 32.33 L7.12 32.39 L23.23 32.4"/><path class="s" d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76"/><path d="M21 9.08 V25.8"/><path d="M38.16 24.69 L38.16 22.72 L38.09 21.98 L37.81 21.03 L37.3 20.18 L36.61 19.47 L35.78 18.95 L35.32 18.76 L34.6 18.59 L33.61 18.56 L32.64 18.76 L31.75 19.19 L30.98 19.81 L30.38 20.59 L29.98 21.5 L29.83 22.23 L29.8 25.33 M9.12 32.4 L9.12 35.92"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 25.8 V22.72 A4.18 4.18 0 0 0 3.84 22.72 V28.88 A3.52 3.52 0 0 0 7.36 32.4 H34.64 A3.52 3.52 0 0 0 38.16 28.88 V22.72 A4.18 4.18 0 0 0 29.8 22.72 V25.8 Z"/><path class="b" d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76"/><path class="i" d="M21 18.92 L21 25.8"/><path class="i" d="M9.12 32.4 V35.92"/><path class="i" d="M32.88 32.4 V35.92"/><path class="ko i" d="M21 9.08 L21 18.92"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 25.8 V22.72 A4.18 4.18 0 0 0 3.84 22.72 V28.88 A3.52 3.52 0 0 0 7.36 32.4 H34.64 A3.52 3.52 0 0 0 38.16 28.88 V22.72 A4.18 4.18 0 0 0 29.8 22.72 V25.8 Z" fill="#4C7DF0" stroke="#4C7DF0"/><path d="M8.24 18.76 V13.48 A4.4 4.4 0 0 1 12.64 9.08 H29.36 A4.4 4.4 0 0 1 33.76 13.48 V18.76" fill="#4C7DF0" stroke="#4C7DF0"/><path d="M21 18.92 L21 25.8" fill="none" stroke="#4C7DF0"/><path d="M9.12 32.4 V35.92" fill="none" stroke="#4C7DF0"/><path d="M32.88 32.4 V35.92" fill="none" stroke="#4C7DF0"/><path d="M21 9.08 L21 18.92" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
