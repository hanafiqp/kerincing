// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "volume-simple",
  label: "Volume simple",
  group: "Media controls",
  story: "Speaker thumps, sound waves push out",
  color: "#14B8A6",
  simple: "volume",
  line: `<g data-part="speaker"><path class="s" d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z"/></g><g data-part="wave1"><path d="M32 17.5 C34.8 21.3 34.8 26.7 32 30.5"/></g><g data-part="wave2"><path d="M38 11 C44.3 18.7 44.3 29.3 38 37"/></g>`,
  glyph: `<g data-part="speaker"><path class="b" d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z"/></g><g data-part="wave1"><path class="i" d="M32 17.5 C34.8 21.3 34.8 26.7 32 30.5"/></g><g data-part="wave2"><path class="i" d="M38 11 C44.3 18.7 44.3 29.3 38 37"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="speaker"><path d="M5.5 18 H13.5 L24.5 8.5 V39.5 L13.5 30 H5.5 Z" fill="#14B8A6" stroke="#14B8A6"/></g><g data-part="wave1"><path d="M32 17.5 C34.8 21.3 34.8 26.7 32 30.5" fill="none" stroke="#14B8A6"/></g><g data-part="wave2"><path d="M38 11 C44.3 18.7 44.3 29.3 38 37" fill="none" stroke="#14B8A6"/></g></g></svg>`,
  parts: {speaker: null, wave1: null, wave2: null},
  motion: [{verb: "pop", part: "speaker", scale: 1.1, beats: 2, gap: 120, origin: "100% 50%", sfx: "music"}, {verb: "pop", part: "wave1", scale: 1.2, origin: "0% 50%", delay: 60, tone: "none"}, {verb: "pop", part: "wave2", scale: 1.15, origin: "0% 50%", delay: 170, tone: "none"}],
};
