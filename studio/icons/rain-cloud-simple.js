// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rain-cloud-simple",
  label: "Rain cloud simple",
  group: "Weather & nature",
  story: "Slides out and back",
  color: "#2F8FEA",
  accent: "#4fb3ee",
  simple: "rain-cloud",
  line: `<g data-part="cloud"><path class="s" d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z"/></g><g data-part="rain1"><path d="m16 36-2.5 6"/></g><g data-part="rain2"><path d="M25.5 36 23 42"/></g><g data-part="rain3"><path d="M35 36l-2.5 6"/></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z"/></g><g data-part="rain1"><path class="i" d="m16 36-2.5 6"/></g><g data-part="rain2"><path class="i" d="M25.5 36 23 42"/></g><g data-part="rain3"><path class="i" d="M35 36l-2.5 6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M15 28.5a8.5 8.5 0 0 1-1-16.9 11 11 0 0 1 21-1.2 9.3 9.3 0 0 1-1.8 18.1Z" fill="#2F8FEA" stroke="#2F8FEA"/></g><g data-part="rain1"><path d="m16 36-2.5 6" fill="none" stroke="#2F8FEA"/></g><g data-part="rain2"><path d="M25.5 36 23 42" fill="none" stroke="#2F8FEA"/></g><g data-part="rain3"><path d="M35 36l-2.5 6" fill="none" stroke="#2F8FEA"/></g></g></svg>`,
  parts: {cloud: null, rain1: null, rain2: null, rain3: null},
  motion: [{verb: "slide", part: "cloud", by: [1.6, 0], hold: 300, sfx: "rain"}, {verb: "slide", part: "rain1", by: [-0.8, 1.9], hold: 20, delay: 0, sfx: "none"}, {verb: "slide", part: "rain2", by: [-0.8, 1.9], hold: 20, delay: 130, sfx: "none"}, {verb: "slide", part: "rain3", by: [-0.8, 1.9], hold: 20, delay: 260, sfx: "none"}],
};
