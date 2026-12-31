// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chat-group-simple",
  label: "Group chat simple",
  group: "Communication",
  story: "Bubbles pop in turn, everyone talks",
  color: "#F59E0B",
  accent: "#60A5FA",
  simple: "chat-group",
  line: `<g data-part="back"><path class="s" d="M11.5 27.5 L10 27.5 L3.5 34 L3.52 9.01 L3.6 8.52 L3.79 7.82 L4.21 6.93 L4.48 6.52 L4.96 5.96 L5.33 5.63 L5.93 5.21 L6.59 4.88 L7.29 4.65 L8.01 4.52 L8.5 4.5 L28.5 4.5 L29.23 4.55 L29.95 4.72 L30.86 5.09 L31.28 5.34 L31.86 5.8 L32.2 6.14 L32.66 6.72 L32.91 7.14 L33.21 7.82 L33.4 8.52 L33.49 9.25 L33.5 14"/></g><g data-part="front"><path class="s" d="M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z"/></g>`,
  glyph: `<g data-part="back"><path class="b" d="M3.5 34 V9.5 A5 5 0 0 1 8.5 4.5 H28.5 A5 5 0 0 1 33.5 9.5 V22.5 A5 5 0 0 1 28.5 27.5 H10 Z"/><path class="gap b" d="M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z"/></g><g data-part="front"><path class="b" d="M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="back"><path d="M3.5 34 V9.5 A5 5 0 0 1 8.5 4.5 H28.5 A5 5 0 0 1 33.5 9.5 V22.5 A5 5 0 0 1 28.5 27.5 H10 Z" fill="#F59E0B" stroke="#F59E0B"/><path d="M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/></g><g data-part="front"><path d="M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z" fill="#F59E0B" stroke="#F59E0B"/></g></g></svg>`,
  parts: {back: null, front: null},
  motion: [{verb: "pop", part: "back", scale: 1.06, origin: "15% 100%"}, {verb: "pop", part: "front", scale: 1.06, origin: "85% 100%", delay: 320}],
};
