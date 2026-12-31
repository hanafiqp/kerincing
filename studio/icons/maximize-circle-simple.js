// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "maximize-circle-simple",
  label: "Maximize circle simple",
  group: "Basic circles",
  story: "Button swells, corners stretch",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "maximize-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M25.47 16.23 L31.77 16.23 L31.77 22.53 M22.53 31.77 L16.23 31.77 L16.23 25.47 M31.56 16.44 L26.1 21.9 M16.44 31.56 L21.9 26.1"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M25.47 16.23 L31.77 16.23 L31.77 22.53"/><path class="ko i" d="M22.53 31.77 L16.23 31.77 L16.23 25.47"/><path class="ko i" d="M31.56 16.44 L26.1 21.9"/><path class="ko i" d="M16.44 31.56 L21.9 26.1"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M25.47 16.23 L31.77 16.23 L31.77 22.53" fill="none" stroke="#fff"/><path d="M22.53 31.77 L16.23 31.77 L16.23 25.47" fill="none" stroke="#fff"/><path d="M31.56 16.44 L26.1 21.9" fill="none" stroke="#fff"/><path d="M16.44 31.56 L21.9 26.1" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "grow", delay: 150}],
};
