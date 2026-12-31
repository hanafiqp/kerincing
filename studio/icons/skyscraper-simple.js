// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "skyscraper-simple",
  label: "Skyscraper simple",
  group: "Buildings",
  story: "Windows light up one by one",
  color: "#4A90FF",
  accent: "#8B5CF6",
  body: "stone",
  size: 9,
  simple: "skyscraper",
  line: `<g data-part="body"><path class="s" d="M13 43.5 V17 A4 4 0 0 1 17 13 H31 A4 4 0 0 1 35 17 V43.5"/><path d="M5 43.5 H43 M21 22 H27 M21 31 H27"/></g><g data-part="top"><path d="M24 4.5 V13"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M13 43.5 V17 A4 4 0 0 1 17 13 H31 A4 4 0 0 1 35 17 V43.5"/><path class="i" d="M5 43.5 H43"/><path class="ko i" d="M21 22 H27"/><path class="ko i" d="M21 31 H27"/></g><g data-part="top"><path class="i" d="M24 4.5 V13"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M13 43.5 V17 A4 4 0 0 1 17 13 H31 A4 4 0 0 1 35 17 V43.5" fill="#4A90FF" stroke="#4A90FF"/><path d="M5 43.5 H43" fill="none" stroke="#4A90FF"/><path d="M21 22 H27" fill="none" stroke="#fff"/><path d="M21 31 H27" fill="none" stroke="#fff"/></g><g data-part="top"><path d="M24 4.5 V13" fill="none" stroke="#4A90FF"/></g></g></svg>`,
  parts: {body: null, top: null},
  motion: [{verb: "pop", part: "body", scale: 1.05, sfx: "beep"}],
};
