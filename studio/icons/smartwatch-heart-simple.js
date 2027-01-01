// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartwatch-heart-simple",
  label: "Smartwatch heart simple",
  group: "Device actions",
  story: "Watch taps the wrist, heart beats",
  color: "#FF8A3D",
  accent: "#FF5C93",
  body: "glass",
  size: 0.3,
  simple: "smartwatch-heart",
  line: `<g data-part="base"><path class="s n" d="M23 35 L14.5 35 L13.54 34.92 L12.62 34.67 L11.75 34.26 L10.96 33.71 L10.29 33.04 L9.52 31.82 L9.19 30.92 L9.02 29.98 L9.02 17.02 L9.33 15.62 L9.74 14.75 L10.29 13.96 L10.96 13.29 L11.75 12.74 L12.62 12.33 L13.54 12.08 L14.5 12 L26.98 12.02 L28.38 12.33 L29.25 12.74 L30.04 13.29 L30.71 13.96 L31.48 15.18 L31.81 16.08 L31.98 17.02 L32 24.5 L31.59 25.05 L30.46 25.32 L28.32 26.26 L27.33 26.91 L25.99 28.08 L24.54 29.97 L23.76 31.57 L23.4 32.7 L23.12 33.84 L23.08 34.43 Z"/><path d="M23 35 L14.5 35 L13.52 34.91 L12.8 34.73 L12.34 34.56 L11.47 34.09 L10.88 33.64 L10.52 33.3 L10.2 32.93 L9.78 32.32 L9.44 31.66 L9.27 31.2 L9.09 30.48 L9.01 29.75 L9.01 17.25 L9.14 16.28 L9.44 15.34 L9.91 14.47 L10.36 13.88 L11.07 13.2 L11.89 12.66 L12.8 12.27 L13.52 12.09 L14.01 12.02 L26.75 12.01 L27.48 12.09 L27.96 12.2 L28.89 12.54 L29.53 12.91 L29.93 13.2 L30.64 13.88 L30.95 14.27 L31.34 14.89 L31.65 15.57 L31.8 16.04 L31.91 16.52 L31.99 17.25 L32 24.75"/><path d="M14 12 L15.5 5 L25.5 5 L27 12 M14 35 L15.5 42 L25.25 42"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z"/><path class="i" d="M14 12 L15.5 5 H25.5 L27 12"/><path class="i" d="M14 35 L15.5 42 H25.5 L27 35"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.5 12 H26.5 A5.5 5.5 0 0 1 32 17.5 V29.5 A5.5 5.5 0 0 1 26.5 35 H14.5 A5.5 5.5 0 0 1 9 29.5 V17.5 A5.5 5.5 0 0 1 14.5 12 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 12 L15.5 5 H25.5 L27 12" fill="none" stroke="#FF8A3D"/><path d="M14 35 L15.5 42 H25.5 L27 35" fill="none" stroke="#FF8A3D"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
