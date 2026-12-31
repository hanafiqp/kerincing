// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-circle-simple",
  label: "Home circle simple",
  group: "Basic circles",
  story: "Button swells, house hops",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "home-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M22.55 15.35 Q24 14.13 25.45 15.35 L33.07 21.86 Q33.87 22.53 32.88 22.87 L31.75 23.24 Q31.35 23.37 31.35 23.79 L31.35 30.3 Q31.35 32.4 29.25 32.4 L18.75 32.4 Q16.65 32.4 16.65 30.3 L16.65 23.79 Q16.65 23.37 16.25 23.24 L15.12 22.87 Q14.13 22.53 14.93 21.86 Z"/><path class="s ac" d="M21.8 32.4 Q21.8 32.4 21.8 32.4 L26.2 32.4 Q26.2 32.4 26.2 32.4 L26.2 27.57 Q26.2 25.89 24.52 25.89 L23.48 25.89 Q21.8 25.89 21.8 27.57 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M22.55 15.35 Q24 14.13 25.45 15.35 L33.07 21.86 Q33.87 22.53 32.88 22.87 L31.75 23.24 Q31.35 23.37 31.35 23.79 L31.35 30.3 Q31.35 32.4 29.25 32.4 L18.75 32.4 Q16.65 32.4 16.65 30.3 L16.65 23.79 Q16.65 23.37 16.25 23.24 L15.12 22.87 Q14.13 22.53 14.93 21.86 Z"/><path class="ko i" d="M21.8 32.4 Q21.8 32.4 21.8 32.4 L26.2 32.4 Q26.2 32.4 26.2 32.4 L26.2 27.57 Q26.2 25.89 24.52 25.89 L23.48 25.89 Q21.8 25.89 21.8 27.57 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M22.55 15.35 Q24 14.13 25.45 15.35 L33.07 21.86 Q33.87 22.53 32.88 22.87 L31.75 23.24 Q31.35 23.37 31.35 23.79 L31.35 30.3 Q31.35 32.4 29.25 32.4 L18.75 32.4 Q16.65 32.4 16.65 30.3 L16.65 23.79 Q16.65 23.37 16.25 23.24 L15.12 22.87 Q14.13 22.53 14.93 21.86 Z" fill="none" stroke="#fff"/><path d="M21.8 32.4 Q21.8 32.4 21.8 32.4 L26.2 32.4 Q26.2 32.4 26.2 32.4 L26.2 27.57 Q26.2 25.89 24.52 25.89 L23.48 25.89 Q21.8 25.89 21.8 27.57 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "knock", origin: "50% 100%", delay: 150}],
};
