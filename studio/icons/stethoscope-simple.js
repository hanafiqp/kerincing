// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stethoscope-simple",
  label: "Stethoscope simple",
  group: "Health",
  story: "Pops",
  color: "#8B5CF6",
  simple: "stethoscope",
  line: `<g data-part="chest"><path class="s" d="M42 22 A5 5 0 0 1 37 27 A5 5 0 0 1 32 22 A5 5 0 0 1 37 17 A5 5 0 0 1 42 22 Z"/></g><path d="M10.5 7H7v11a10 10 0 0 0 20 0V7h-3.5 M17 28v4a10 10 0 0 0 20 0v-4.5"/>`,
  glyph: `<g data-part="chest"><path class="b" d="M42 22 A5 5 0 0 1 37 27 A5 5 0 0 1 32 22 A5 5 0 0 1 37 17 A5 5 0 0 1 42 22 Z"/></g><path class="i" d="M10.5 7H7v11a10 10 0 0 0 20 0V7h-3.5"/><path class="i" d="M17 28v4a10 10 0 0 0 20 0v-4.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chest"><path d="M42 22 A5 5 0 0 1 37 27 A5 5 0 0 1 32 22 A5 5 0 0 1 37 17 A5 5 0 0 1 42 22 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><path d="M10.5 7H7v11a10 10 0 0 0 20 0V7h-3.5" fill="none" stroke="#8B5CF6"/><path d="M17 28v4a10 10 0 0 0 20 0v-4.5" fill="none" stroke="#8B5CF6"/></g></svg>`,
  parts: {chest: null},
  motion: [{verb: "pop", part: "chest", scale: 1.3, beats: 2, gap: 120, tone: "beat", sfx: "heartbeat"}],
};
