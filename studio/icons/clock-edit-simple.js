// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-edit-simple",
  label: "Clock edit simple",
  group: "Clocks & alarms",
  story: "Hands jump, pencil scribbles",
  color: "#2FA8F0",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "clock-edit",
  line: `<path class="s n" d="M22.96 37.56 L21 37.68 L18.55 37.49 L16.63 37.08 L14.77 36.44 L13 35.58 L10.96 34.22 L9.15 32.56 L7.89 31.05 L6.58 28.97 L5.78 27.17 L5.19 25.3 L4.79 22.87 L4.75 20.42 L4.99 18.47 L5.61 16.09 L6.36 14.27 L7.6 12.15 L8.81 10.6 L10.2 9.21 L11.75 8 L13.87 6.76 L15.69 6.01 L17.58 5.48 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.68 6.55 L29.42 7.47 L31.04 8.58 L32.51 9.89 L33.82 11.36 L34.67 12.56 L35.42 13.83 L36.04 15.17 L36.54 16.56 L36.92 17.98 L37.16 19.44 L37.27 20.91 L37.25 22.38 L36.27 23.3 L35.4 23.93 L33.93 25.33 L28.86 30.53 L25 34.25 L23.82 35.77 L23.4 36.63 Z"/><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path d="M22.98 37.56 L21.74 37.66 L20.26 37.66 L19.02 37.56 L17.79 37.36 L16.59 37.07 L15.41 36.69 L14.26 36.22 L13.15 35.66 L12.08 35.02 L11.07 34.3 L10.12 33.51 L9.23 32.65 L8.41 31.72 L7.66 30.73 L6.98 29.68 L6.39 28.59 L5.89 27.46 L5.47 26.29 L5.14 25.09 L4.91 23.87 L4.77 22.64 L4.72 21.4 L4.77 20.16 L4.91 18.93 L5.14 17.71 L5.47 16.51 L5.89 15.34 L6.39 14.21 L6.98 13.12 L7.66 12.07 L8.41 11.08 L9.23 10.15 L10.12 9.29 L11.07 8.5 L12.08 7.78 L13.15 7.14 L14.26 6.58 L15.41 6.11 L16.59 5.73 L17.79 5.44 L19.02 5.24 L20.26 5.14 L21.5 5.13 L22.73 5.21 L23.96 5.39 L25.17 5.66 L26.36 6.03 L27.52 6.48 L28.63 7.02 L29.71 7.64 L30.73 8.35 L31.7 9.13 L32.6 9.98 L33.44 10.89 L34.2 11.87 L35.02 13.12 L35.61 14.21 L36.11 15.34 L36.53 16.51 L36.86 17.71 L37.09 18.93 L37.23 20.16 L37.28 21.4 L37.23 22.64"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {mark: null, hands0: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
