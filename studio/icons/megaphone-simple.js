// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-simple",
  label: "Megaphone simple",
  group: "Communication",
  story: "Trigger squeezed, megaphone blares waves out",
  color: "#FF5A5F",
  accent: "#FFC940",
  simple: "megaphone",
  line: `<g data-part="mega"><path class="s" d="M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z"/><g data-part="trigger"><path d="M11 28.5 L13.8 41.5 H22.5 L20 30"/></g></g><g data-part="w1"><path d="M41 17 C43.8 20.5 43.8 24.5 41 28"/></g>`,
  glyph: `<g data-part="mega"><path class="b" d="M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z"/><g data-part="trigger"><path class="i" d="M11 28.5 L13.8 41.5 H22.5 L20 30"/></g></g><g data-part="w1"><path class="i" d="M41 17 C43.8 20.5 43.8 24.5 41 28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mega"><path d="M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z" fill="#FF5A5F" stroke="#FF5A5F"/><g data-part="trigger"><path d="M11 28.5 L13.8 41.5 H22.5 L20 30" fill="none" stroke="#FF5A5F"/></g></g><g data-part="w1"><path d="M41 17 C43.8 20.5 43.8 24.5 41 28" fill="none" stroke="#FF5A5F"/></g></g></svg>`,
  parts: {mega: null, trigger: "mega", w1: null},
  motion: [{verb: "press", part: "trigger", hinge: [24, 31], angle: -18}, {verb: "ring", sfx: "siren", part: "mega", pivot: [17, 34], style: "rattle", amp: 3, tone: "none", delay: 120}, {verb: "light", sfx: "none", sequence: ["w1"], fill: true, hold: 480, tone: "none", delay: 160}],
};
