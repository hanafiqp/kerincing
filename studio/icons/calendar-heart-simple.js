// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-heart-simple",
  label: "Calendar heart simple",
  group: "Time",
  story: "Pops",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-heart",
  line: `<path class="s" d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z"/><g data-part="mark"><path class="s ac" d="M24 36.5l-6.3-6.1a3.7 3.7 0 0 1 5.3-5.2l1 1 1-1a3.7 3.7 0 0 1 5.3 5.2Z"/></g><path d="M16 6v7.5 M32 6v7.5"/>`,
  glyph: `<path class="b" d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z"/><path class="i" d="M16 6 L16 10"/><path class="i" d="M32 6 L32 10"/><g data-part="mark"><path class="ko i" d="M24 36.5l-6.3-6.1a3.7 3.7 0 0 1 5.3-5.2l1 1 1-1a3.7 3.7 0 0 1 5.3 5.2Z"/></g><path class="ko i" d="M16 10 L16 13.5"/><path class="ko i" d="M32 10 L32 13.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10 H34 A7 7 0 0 1 41 17 V35 A7 7 0 0 1 34 42 H14 A7 7 0 0 1 7 35 V17 A7 7 0 0 1 14 10 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M16 6 L16 10" fill="none" stroke="#FF6B5E"/><path d="M32 6 L32 10" fill="none" stroke="#FF6B5E"/><g data-part="mark"><path d="M24 36.5l-6.3-6.1a3.7 3.7 0 0 1 5.3-5.2l1 1 1-1a3.7 3.7 0 0 1 5.3 5.2Z" fill="none" stroke="#fff"/></g><path d="M16 10 L16 13.5" fill="none" stroke="#fff"/><path d="M32 10 L32 13.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {mark: null},
  motion: [{verb: "pop", part: "mark", scale: 1.25, beats: 2, gap: 190, tone: "beat"}],
};
