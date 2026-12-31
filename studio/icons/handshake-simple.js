// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "handshake-simple",
  label: "Handshake simple",
  group: "Hands",
  story: "Two hands meet and shake",
  color: "#FFB067",
  body: "creature",
  size: 0.9,
  simple: "handshake",
  line: `<g data-part="all"><path class="liq" d="M5 12 V33 M5 30.5 H9 L19.5 40 C21.5 41.8 24.5 41.8 26.5 40 L38.5 30.5 H43 M43 12 V33"/><path class="liq" d="M43 14 H36 L29.5 10.8 C27.5 9.8 25.5 10.2 24 11.7 L15.5 20 C17.5 25 22.5 25 26 21.5 L28 20 L38.5 30.5"/><path class="liq" d="M5 14 H12 L17 11.5"/></g>`,
  glyph: `<g data-part="all"><path class="i o" d="M5 12 V33"/><path class="i o" d="M5 30.5 H9 L19.5 40 C21.5 41.8 24.5 41.8 26.5 40 L38.5 30.5 H43"/><path class="i o" d="M43 12 V33"/><path class="i o" d="M43 14 H36 L29.5 10.8 C27.5 9.8 25.5 10.2 24 11.7 L15.5 20 C17.5 25 22.5 25 26 21.5 L28 20 L38.5 30.5"/><path class="i o" d="M5 14 H12 L17 11.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M5 12 V33" fill="none" stroke="#FFB067" stroke-width="4.8"/><path d="M5 30.5 H9 L19.5 40 C21.5 41.8 24.5 41.8 26.5 40 L38.5 30.5 H43" fill="none" stroke="#FFB067" stroke-width="4.8"/><path d="M43 12 V33" fill="none" stroke="#FFB067" stroke-width="4.8"/><path d="M43 14 H36 L29.5 10.8 C27.5 9.8 25.5 10.2 24 11.7 L15.5 20 C17.5 25 22.5 25 26 21.5 L28 20 L38.5 30.5" fill="none" stroke="#FFB067" stroke-width="4.8"/><path d="M5 14 H12 L17 11.5" fill="none" stroke="#FFB067" stroke-width="4.8"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "cheer"}],
};
