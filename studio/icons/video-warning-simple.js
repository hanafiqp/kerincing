// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-warning-simple",
  label: "Video warning simple",
  group: "Photo & film actions",
  story: "Camera shuts, warning wobbles",
  color: "#6366F1",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "video-warning",
  line: `<g data-part="lens"><path class="s" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path d="M27.6 18.76 L38.16 12.6 L38.16 21.77 M30.4 25.67 L27.6 24.04"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
