// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-paused-simple",
  label: "Phone paused simple",
  group: "Calls & calendar",
  story: "Handset rattles, bars press in",
  color: "#22C55E",
  accent: "#FF8F4A",
  body: "plastic",
  size: 0.7,
  simple: "phone-paused",
  line: `<g data-part="handset"><path class="s n" d="M25.58 35.81 L23.37 35.12 L20.85 34.08 L18.87 33.05 L16.63 31.61 L14.89 30.25 L12.97 28.44 L11.23 26.45 L9.93 24.65 L8.35 21.94 L7.22 19.45 L6.19 16.37 L5.55 13.57 L5.16 10.66 L5.22 9.67 L5.34 9.18 L5.77 8.28 L6.06 7.88 L6.78 7.2 L7.66 6.72 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L16.5 22.45 L18.13 24.27 L19.95 25.9 L21.94 27.29 L24.08 28.44 L27.6 24.04 L28.92 24.6 L28.11 25.29 L26.81 26.95 L26.27 28.48 L26.03 29.49 L26.01 32.04 L26.08 32.97 L26 35.04 L26.05 35.45 Z"/><path d="M25.81 35.87 L23.59 35.2 L21.47 34.37 L19.45 33.38 L17.54 32.23 L15.75 30.95 L14.07 29.52 L12.52 27.96 L11.09 26.27 L9.69 24.28 L8.56 22.35 L7.57 20.3 L6.74 18.15 L6 15.68 L5.47 13.1 L5.16 10.66 L5.18 9.91 L5.27 9.42 L5.43 8.95 L5.64 8.5 L5.91 8.07 L6.22 7.69 L6.59 7.35 L6.99 7.06 L7.43 6.82 L7.89 6.63 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.98 20.25 L15.64 21.27 L16.35 22.26 L17.13 23.2 L17.96 24.1 L19.02 25.11 L19.95 25.9 L20.93 26.63 L21.94 27.29 L23 27.9 L24.08 28.44 L27.6 24.04 L28.73 24.52"/></g><g data-part="mark"><path class="liq" d="M32.4 30 V43 M40.6 30 V43"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M32.4 30 H40.6 V43 H32.4 Z"/><path class="gap i" d="M32.4 30 V43"/><path class="gap i" d="M40.6 30 V43"/><g data-part="mark"><path class="i" d="M32.4 30 V43"/><path class="i" d="M40.6 30 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M32.4 30 H40.6 V43 H32.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.4 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.6 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.4 30 V43" fill="none" stroke="#FF8F4A"/><path d="M40.6 30 V43" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150}],
};
