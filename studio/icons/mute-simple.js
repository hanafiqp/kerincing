// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mute-simple",
  label: "Mute simple",
  group: "Media controls",
  story: "Red X pops on, speaker ducks quiet",
  color: "#7C8CFF",
  accent: "#FF4D5E",
  simple: "mute",
  line: `<g data-part="speaker"><path class="s" d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z"/></g><g data-part="x"><path d="M32 18.5 L43 29.5 M43 18.5 L32 29.5"/></g>`,
  glyph: `<g data-part="speaker"><path class="b" d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z"/></g><g data-part="x"><path class="i" d="M32 18.5 L43 29.5"/><path class="i" d="M43 18.5 L32 29.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="speaker"><path d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z" fill="#7C8CFF" stroke="#7C8CFF"/></g><g data-part="x"><path d="M32 18.5 L43 29.5" fill="none" stroke="#7C8CFF"/><path d="M43 18.5 L32 29.5" fill="none" stroke="#7C8CFF"/></g></g></svg>`,
  parts: {speaker: null, x: null},
  motion: [{verb: "pop", part: "x", scale: 1.2, tone: "pop"}, {verb: "press", part: "speaker", depth: 1.8, hold: 260, delay: 60, sfx: "none"}],
};
