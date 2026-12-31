// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cast-simple",
  label: "Cast simple",
  group: "Media controls",
  story: "Signal ripples out, the screen lights up",
  color: "#5B6CFF",
  simple: "cast",
  line: `<path class="s" d="M8 8 H40 A4 4 0 0 1 44 12 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V12 A4 4 0 0 1 8 8 Z"/><g data-part="dot"><path class="s lt" d="M9.7 31.5 A2.8 2.8 0 1 0 15.3 31.5 A2.8 2.8 0 1 0 9.7 31.5 Z"/></g><g data-part="arc1"><path d="M11.85 23.03 L14.58 23.72 Q15.97 24.07 17.13 24.89 Q18.3 25.7 19.11 26.87 Q19.93 28.03 20.28 29.42 L20.97 32.15"/></g><g data-part="arc2"><path d="M11.84 16.05 L16.97 17.17 Q18.38 17.48 19.65 18.16 Q20.92 18.84 22.04 19.75 Q23.15 20.66 24.08 21.76 Q25.01 22.87 25.71 24.12 Q26.41 25.38 26.87 26.75 Q27.32 28.12 27.5 29.55 L27.85 32.18"/></g>`,
  glyph: `<path class="b" d="M8 8 H40 A4 4 0 0 1 44 12 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V12 A4 4 0 0 1 8 8 Z"/><g data-part="dot"><path class="ko i" d="M9.7 31.5 A2.8 2.8 0 1 0 15.3 31.5 A2.8 2.8 0 1 0 9.7 31.5 Z"/></g><g data-part="arc1"><path class="ko i" d="M11.85 23.03 L14.58 23.72 Q15.97 24.07 17.13 24.89 Q18.3 25.7 19.11 26.87 Q19.93 28.03 20.28 29.42 L20.97 32.15"/></g><g data-part="arc2"><path class="ko i" d="M11.84 16.05 L16.97 17.17 Q18.38 17.48 19.65 18.16 Q20.92 18.84 22.04 19.75 Q23.15 20.66 24.08 21.76 Q25.01 22.87 25.71 24.12 Q26.41 25.38 26.87 26.75 Q27.32 28.12 27.5 29.55 L27.85 32.18"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8 H40 A4 4 0 0 1 44 12 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V12 A4 4 0 0 1 8 8 Z" fill="#5B6CFF" stroke="#5B6CFF"/><g data-part="dot"><path d="M9.7 31.5 A2.8 2.8 0 1 0 15.3 31.5 A2.8 2.8 0 1 0 9.7 31.5 Z" fill="none" stroke="#fff"/></g><g data-part="arc1"><path d="M11.85 23.03 L14.58 23.72 Q15.97 24.07 17.13 24.89 Q18.3 25.7 19.11 26.87 Q19.93 28.03 20.28 29.42 L20.97 32.15" fill="none" stroke="#fff"/></g><g data-part="arc2"><path d="M11.84 16.05 L16.97 17.17 Q18.38 17.48 19.65 18.16 Q20.92 18.84 22.04 19.75 Q23.15 20.66 24.08 21.76 Q25.01 22.87 25.71 24.12 Q26.41 25.38 26.87 26.75 Q27.32 28.12 27.5 29.55 L27.85 32.18" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {dot: null, arc1: null, arc2: null},
  motion: [{verb: "pop", part: "dot", scale: 1.35, tone: "none"}, {verb: "pop", part: "arc1", scale: 1.15, origin: "0% 100%", delay: 110, tone: "none"}, {verb: "pop", part: "arc2", scale: 1.1, origin: "0% 100%", delay: 220, sfx: "success"}],
};
