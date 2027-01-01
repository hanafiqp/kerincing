// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pill-check-simple",
  label: "Pill check simple",
  group: "Health actions",
  story: "Pill rolls, check lands",
  color: "#FF6B6B",
  accent: "#2FC274",
  body: "plastic",
  size: 0.1,
  simple: "pill-check",
  line: `<g data-part="base"><path class="s" d="M15.09 15.49 L22.99 7.58 C26.26 4.32 31.55 4.32 34.82 7.58 C38.08 10.85 38.08 16.14 34.82 19.41 L26.91 27.31 Z"/><path class="s" d="M15.09 15.49 L7.18 23.39 C3.92 26.66 3.92 31.95 7.18 35.22 C10.45 38.48 15.74 38.48 19.01 35.22 L26.91 27.31 Z"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.09 15.49 L22.99 7.58 C26.26 4.32 31.55 4.32 34.82 7.58 C38.08 10.85 38.08 16.14 34.82 19.41 L26.91 27.31 Z"/><path class="gap b" d="M15.09 15.49 L7.18 23.39 C3.92 26.66 3.92 31.95 7.18 35.22 C10.45 38.48 15.74 38.48 19.01 35.22 L26.91 27.31 Z"/><path class="b" d="M15.09 15.49 L7.18 23.39 C3.92 26.66 3.92 31.95 7.18 35.22 C10.45 38.48 15.74 38.48 19.01 35.22 L26.91 27.31 Z"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.09 15.49 L22.99 7.58 C26.26 4.32 31.55 4.32 34.82 7.58 C38.08 10.85 38.08 16.14 34.82 19.41 L26.91 27.31 Z" fill="#FF6B6B" stroke="#FF6B6B"/><path d="M15.09 15.49 L7.18 23.39 C3.92 26.66 3.92 31.95 7.18 35.22 C10.45 38.48 15.74 38.48 19.01 35.22 L26.91 27.31 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M15.09 15.49 L7.18 23.39 C3.92 26.66 3.92 31.95 7.18 35.22 C10.45 38.48 15.74 38.48 19.01 35.22 L26.91 27.31 Z" fill="#FF6B6B" stroke="#FF6B6B"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 9, cycles: 1, tone: "none", sfx: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
