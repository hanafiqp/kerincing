// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-camera-simple",
  label: "Video camera simple",
  group: "Media controls",
  story: "Record lamp blinks, lens hood zooms",
  color: "#FF7A45",
  accent: "#FF2E4D",
  simple: "video-camera",
  line: `<path class="s" d="M9.5 11 H26.5 A5 5 0 0 1 31.5 16 V32 A5 5 0 0 1 26.5 37 H9.5 A5 5 0 0 1 4.5 32 V16 A5 5 0 0 1 9.5 11 Z"/><g data-part="hood"><path d="M31.5 21 L43.5 14 V34 L31.5 27"/></g>`,
  glyph: `<path class="b" d="M9.5 11 H26.5 A5 5 0 0 1 31.5 16 V32 A5 5 0 0 1 26.5 37 H9.5 A5 5 0 0 1 4.5 32 V16 A5 5 0 0 1 9.5 11 Z"/><g data-part="hood"><path class="i" d="M31.5 21 L43.5 14 V34 L31.5 27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 11 H26.5 A5 5 0 0 1 31.5 16 V32 A5 5 0 0 1 26.5 37 H9.5 A5 5 0 0 1 4.5 32 V16 A5 5 0 0 1 9.5 11 Z" fill="#FF7A45" stroke="#FF7A45"/><g data-part="hood"><path d="M31.5 21 L43.5 14 V34 L31.5 27" fill="none" stroke="#FF7A45"/></g></g></svg>`,
  parts: {hood: null},
  motion: [{verb: "pop", part: "hood", scale: 1.18, origin: "0% 50%", delay: 120, tone: "none", sfx: "beep"}],
};
