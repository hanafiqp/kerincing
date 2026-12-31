// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-simple",
  label: "Deploy rocket simple",
  group: "Build & deploy",
  story: "Flame flares, the rocket shoots up",
  color: "#FF6B5B",
  accent: "#FFB020",
  body: "metal",
  size: 2.6,
  simple: "deploy-rocket",
  line: `<g data-part="rocket"><path class="s" d="M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z"/><path d="M15.5 22.5 L6 31 V40 L15.5 33 M32.5 22.5 L42 31 V40 L32.5 33"/><circle class="pt" cx="24" cy="20" r="3"/><g data-part="flame"><path d="M24 40 V43.5"/></g></g>`,
  glyph: `<g data-part="rocket"><path class="b" d="M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z"/><path class="i" d="M15.5 22.5 L6 31 V40 L15.5 33"/><path class="i" d="M32.5 22.5 L42 31 V40 L32.5 33"/><g data-part="flame"><path class="i" d="M24 40 V43.5"/></g><circle class="ko pt" cx="24" cy="20" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="rocket"><path d="M24 5.5 C30 10 32.5 16 32.5 23 V33 H15.5 V23 C15.5 16 18 10 24 5.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M15.5 22.5 L6 31 V40 L15.5 33" fill="none" stroke="#FF6B5B"/><path d="M32.5 22.5 L42 31 V40 L32.5 33" fill="none" stroke="#FF6B5B"/><g data-part="flame"><path d="M24 40 V43.5" fill="none" stroke="#FF6B5B"/></g><circle cx="24" cy="20" r="3" fill="#fff"/></g></g></svg>`,
  parts: {rocket: null, flame: "rocket"},
  motion: [{verb: "light", glow: "flame", flicker: true, hold: 300, tone: "none", sfx: "none"}, {verb: "slide", part: "rocket", by: [0, -3], hold: 180, material: "whoosh", sfx: "jet", delay: 160}],
};
