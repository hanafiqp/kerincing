// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sun-simple",
  label: "Sun simple",
  group: "Weather & nature",
  story: "Spins once, then pops",
  color: "#FFB01F",
  simple: "sun",
  line: `<g data-part="core"><path class="s" d="M32 24 A8 8 0 0 1 24 32 A8 8 0 0 1 16 24 A8 8 0 0 1 24 16 A8 8 0 0 1 32 24 Z"/></g><g data-part="rays"><path d="M24 4.5 V7.5 M24 40.5 V43.5 M4.5 24 H7.5 M40.5 24 H43.5 M10.2 10.2 L12.3 12.3 M35.7 35.7 L37.8 37.8 M10.2 37.8 L12.3 35.7 M35.7 12.3 L37.8 10.2"/></g>`,
  glyph: `<g data-part="core"><path class="b" d="M32 24 A8 8 0 0 1 24 32 A8 8 0 0 1 16 24 A8 8 0 0 1 24 16 A8 8 0 0 1 32 24 Z"/></g><g data-part="rays"><path class="i" d="M24 4.5 V7.5"/><path class="i" d="M24 40.5 V43.5"/><path class="i" d="M4.5 24 H7.5"/><path class="i" d="M40.5 24 H43.5"/><path class="i" d="M10.2 10.2 L12.3 12.3"/><path class="i" d="M35.7 35.7 L37.8 37.8"/><path class="i" d="M10.2 37.8 L12.3 35.7"/><path class="i" d="M35.7 12.3 L37.8 10.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="core"><path d="M32 24 A8 8 0 0 1 24 32 A8 8 0 0 1 16 24 A8 8 0 0 1 24 16 A8 8 0 0 1 32 24 Z" fill="#FFB01F" stroke="#FFB01F"/></g><g data-part="rays"><path d="M24 4.5 V7.5" fill="none" stroke="#FFB01F"/><path d="M24 40.5 V43.5" fill="none" stroke="#FFB01F"/><path d="M4.5 24 H7.5" fill="none" stroke="#FFB01F"/><path d="M40.5 24 H43.5" fill="none" stroke="#FFB01F"/><path d="M10.2 10.2 L12.3 12.3" fill="none" stroke="#FFB01F"/><path d="M35.7 35.7 L37.8 37.8" fill="none" stroke="#FFB01F"/><path d="M10.2 37.8 L12.3 35.7" fill="none" stroke="#FFB01F"/><path d="M35.7 12.3 L37.8 10.2" fill="none" stroke="#FFB01F"/></g></g></svg>`,
  parts: {core: null, rays: null},
  motion: [{verb: "spin", part: "rays", pivot: [24, 24], turns: 0.25, duration: 1300, sound: "none"}, {verb: "pop", part: "core", scale: 1.12, tone: "none", sfx: "glow"}],
};
