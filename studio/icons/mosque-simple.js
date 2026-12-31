// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mosque-simple",
  label: "Mosque simple",
  group: "Buildings",
  story: "Pops",
  color: "#2FC274",
  accent: "#FFBE2E",
  body: "stone",
  size: 5,
  simple: "mosque",
  line: `<g data-part="dome"><path class="s" d="M12.5 42 V30.5 C12.5 24 16.5 21 20.5 19.8 C22.3 19.2 23.4 18.2 24 16.8 C24.6 18.2 25.7 19.2 27.5 19.8 C31.5 21 35.5 24 35.5 30.5 V42"/></g><g data-part="moon"><path d="M24.3 3.9 A4 4 0 1 0 28 8.6"/></g><path d="M4.5 42 V22 M43.5 42 V22 M4.5 42 H43.5 M24 42 V34.5"/>`,
  glyph: `<g data-part="dome"><path class="b" d="M12.5 42 V30.5 C12.5 24 16.5 21 20.5 19.8 C22.3 19.2 23.4 18.2 24 16.8 C24.6 18.2 25.7 19.2 27.5 19.8 C31.5 21 35.5 24 35.5 30.5 V42"/></g><g data-part="moon"><path class="i" d="M24.3 3.9 A4 4 0 1 0 28 8.6"/></g><path class="i" d="M4.5 42 V22"/><path class="i" d="M43.5 42 V22"/><path class="i" d="M4.5 42 H43.5"/><path class="ko i" d="M24 42 V34.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dome"><path d="M12.5 42 V30.5 C12.5 24 16.5 21 20.5 19.8 C22.3 19.2 23.4 18.2 24 16.8 C24.6 18.2 25.7 19.2 27.5 19.8 C31.5 21 35.5 24 35.5 30.5 V42" fill="#2FC274" stroke="#2FC274"/></g><g data-part="moon"><path d="M24.3 3.9 A4 4 0 1 0 28 8.6" fill="none" stroke="#2FC274"/></g><path d="M4.5 42 V22" fill="none" stroke="#2FC274"/><path d="M43.5 42 V22" fill="none" stroke="#2FC274"/><path d="M4.5 42 H43.5" fill="none" stroke="#2FC274"/><path d="M24 42 V34.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {dome: null, moon: null},
  motion: [{verb: "pop", part: "moon", scale: 1.2, sfx: "reed"}, {verb: "pop", part: "dome", scale: 1.05, origin: "50% 100%", tone: "none", sfx: "none", delay: 90}],
};
