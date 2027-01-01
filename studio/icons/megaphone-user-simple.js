// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-user-simple",
  label: "Megaphone user simple",
  group: "Tool actions",
  story: "Swings",
  color: "#FF5A5F",
  accent: "#20C997",
  body: "plastic",
  size: 0.7,
  simple: "megaphone-user",
  line: `<g data-part="base"><path class="s n" d="M25.84 31.18 L14.84 25.36 L8.68 25.36 L7.71 25.27 L6.33 24.81 L5.12 23.98 L4.19 22.86 L3.76 21.99 L3.42 20.57 L3.49 19.11 L3.95 17.73 L4.78 16.52 L5.5 15.87 L6.77 15.16 L7.71 14.89 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 23.82 L29.64 24.24 L29.15 24.78 L28.87 24.98 L28.24 25.84 L27.98 26.06 L27.31 27.27 L26.6 29.15 L26.43 29.41 L26.44 29.78 L26.23 31.03 Z"/><path d="M26.06 31.3 L14.84 25.36 L8.19 25.34 L7.7 25.27 L6.98 25.08 L6.52 24.9 L5.86 24.55 L5.08 23.94 L4.42 23.2 L4.03 22.58 L3.64 21.66 L3.44 20.7 L3.41 19.71 L3.57 18.73 L3.92 17.81 L4.28 17.16 L4.57 16.76 L5.27 16.05 L5.66 15.75 L6.29 15.37 L7.21 15.01 L7.94 14.85 L8.43 14.81 L14.84 14.8 L29.8 6.88 L29.8 23.82"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 L36.41 15.85 L36.91 16.67 L37.3 17.51 L37.58 18.36 L37.72 19.01 L37.8 19.86 L37.77 20.73 L37.63 21.58"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}],
};
