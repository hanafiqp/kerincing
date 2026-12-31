// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lightning-simple",
  label: "Lightning simple",
  group: "Weather & nature",
  story: "Storm cloud rumbles, bolt flashes",
  color: "#FFB81C",
  simple: "lightning",
  line: `<g data-part="cloud"><path class="s" d="M14.5 30.5a8.5 8.5 0 0 1-.7-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-.8 18.1"/></g><g data-part="sparks"><path d="m26 22-6 10h8.5l-6 10"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M14.5 30.5a8.5 8.5 0 0 1-.7-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-.8 18.1 Z"/></g><g data-part="sparks"><path class="i" d="M20.75 30.75 L20 32 L28.5 32 L22.5 42"/><path class="ko i" d="M26 22 L20.75 30.75"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M14.5 30.5a8.5 8.5 0 0 1-.7-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-.8 18.1 Z" fill="#FFB81C" stroke="#FFB81C"/></g><g data-part="sparks"><path d="M20.75 30.75 L20 32 L28.5 32 L22.5 42" fill="none" stroke="#FFB81C"/><path d="M26 22 L20.75 30.75" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cloud: null, sparks: null},
  motion: [{verb: "ring", sfx: "thunder", part: "cloud", pivot: [24, 23], style: "rattle", amp: 2.5, tone: "none"}, {verb: "light", glow: "sparks", flicker: true, hold: 500, tone: "none", delay: 60}],
};
