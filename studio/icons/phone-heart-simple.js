// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-heart-simple",
  label: "Phone heart simple",
  group: "Calls & calendar",
  story: "Handset rattles, heart beats",
  color: "#22C55E",
  accent: "#FF5C93",
  body: "plastic",
  size: 0.7,
  simple: "phone-heart",
  line: `<g data-part="handset"><path class="s n" d="M22.94 34.97 L21.26 34.27 L19.25 33.27 L17.73 32.35 L15.92 31.08 L14.56 29.96 L12.97 28.44 L11.51 26.79 L10.43 25.39 L9.22 23.52 L8.14 21.54 L7.22 19.45 L6.59 17.71 L5.95 15.45 L5.47 13.1 L5.16 10.66 L5.22 9.67 L5.53 8.72 L6.06 7.88 L6.78 7.2 L7.66 6.72 L8.13 6.56 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L18.48 24.61 L20.34 26.19 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.24 25.15 L29.91 25.61 L28.94 25.95 L27.2 27.03 L25.68 28.43 L25.35 28.83 L24.46 30.1 L23.8 31.5 L23.48 32.48 L23.06 34.48 Z"/><path d="M22.94 34.97 L20.85 34.08 L18.87 33.05 L16.99 31.86 L15.23 30.53 L13.59 29.07 L12.08 27.47 L10.69 25.74 L9.45 23.9 L8.24 21.74 L7.22 19.45 L6.38 17.04 L5.74 14.52 L5.32 12.13 L5.16 10.66 L5.16 10.16 L5.22 9.67 L5.43 8.95 L5.64 8.5 L6.06 7.88 L6.4 7.51 L6.99 7.06 L7.66 6.72 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.62 23.75 L18.65 24.78 L19.76 25.74 L20.73 26.48 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.54 25.28"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
