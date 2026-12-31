// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-sun-simple",
  label: "Cloud sun simple",
  group: "Weather",
  story: "Swings, then slides out and back",
  color: "#4AA8FF",
  accent: "#FFBE1F",
  body: "water",
  size: 1,
  simple: "cloud-sun",
  line: `<g data-part="cloud"><path class="s" d="M14 42a8.5 8.5 0 0 1-1-16.9 10.3 10.3 0 0 1 19.7 1.7A7.7 7.7 0 0 1 32 42Z"/></g><g data-part="sun"><path d="M31 4.5v3 M43.5 17h-3 M39.8 8.2l-2.1 2.1 M22.2 8.2l2.1 2.1"/></g><path d="M23.8 15.6a7.4 7.4 0 1 1 12.3 6.7"/>`,
  glyph: `<g data-part="cloud"><path class="b" d="M14 42a8.5 8.5 0 0 1-1-16.9 10.3 10.3 0 0 1 19.7 1.7A7.7 7.7 0 0 1 32 42Z"/></g><g data-part="sun"><path class="i" d="M31 4.5v3"/><path class="i" d="M43.5 17h-3"/><path class="i" d="M39.8 8.2l-2.1 2.1"/><path class="i" d="M22.2 8.2l2.1 2.1"/></g><path class="i" d="M23.8 15.6a7.4 7.4 0 1 1 12.3 6.7"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M14 42a8.5 8.5 0 0 1-1-16.9 10.3 10.3 0 0 1 19.7 1.7A7.7 7.7 0 0 1 32 42Z" fill="#4AA8FF" stroke="#4AA8FF"/></g><g data-part="sun"><path d="M31 4.5v3" fill="none" stroke="#4AA8FF"/><path d="M43.5 17h-3" fill="none" stroke="#4AA8FF"/><path d="M39.8 8.2l-2.1 2.1" fill="none" stroke="#4AA8FF"/><path d="M22.2 8.2l2.1 2.1" fill="none" stroke="#4AA8FF"/></g><path d="M23.8 15.6a7.4 7.4 0 1 1 12.3 6.7" fill="none" stroke="#4AA8FF"/></g></svg>`,
  parts: {cloud: null, sun: null},
  motion: [{verb: "ring", part: "sun", pivot: [31, 17], amp: 16, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "slide", part: "cloud", by: [-2.2, 0], hold: 180, sfx: "none"}],
};
