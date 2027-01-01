// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layers-eye-simple",
  label: "Layers eye simple",
  group: "Lists & layers",
  story: "Sheets lift, eye blinks",
  color: "#10B981",
  accent: "#3F9BFF",
  body: "paper",
  size: 1,
  simple: "layers-eye",
  line: `<g data-part="top"><path class="s" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g><path d="M4.28 21.4 L21 30.2 L26.72 27.19 M32.88 23.95 L37.72 21.4"/><path d="M4.28 29.32 L21 38.12 L21.22 38"/>`,
  glyph: `<g data-part="top"><path class="b" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><path class="i" d="M4.28 21.4 L21 30.2 L37.72 21.4"/><path class="i" d="M4.28 29.32 L21 38.12 L37.72 29.32"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z" fill="#10B981" stroke="#10B981"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M4.28 21.4 L21 30.2 L37.72 21.4" fill="none" stroke="#10B981"/><path d="M4.28 29.32 L21 38.12 L37.72 29.32" fill="none" stroke="#10B981"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#3F9BFF"/><circle cx="36.5" cy="36.5" r="2.2" fill="#3F9BFF"/></g></g></svg>`,
  parts: {top: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "top"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "view", delay: 150}],
};
