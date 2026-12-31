// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stopwatch-simple",
  label: "Stopwatch simple",
  group: "Time",
  story: "Crown clicks, hand sweeps a lap",
  color: "#FF8A3D",
  simple: "stopwatch",
  line: `<path class="s" d="M39 27.5 A15 15 0 0 1 24 42.5 A15 15 0 0 1 9 27.5 A15 15 0 0 1 24 12.5 A15 15 0 0 1 39 27.5 Z"/><g data-part="crown"><path d="M24 12.5 V5.5 M18.5 5.5 H29.5"/></g><path d="M35 16.5 L38 13.5"/><g data-part="hand"><path d="M24 27.5 V19"/></g>`,
  glyph: `<path class="b" d="M39 27.5 A15 15 0 0 1 24 42.5 A15 15 0 0 1 9 27.5 A15 15 0 0 1 24 12.5 A15 15 0 0 1 39 27.5 Z"/><g data-part="crown"><path class="i" d="M24 12.5 V5.5"/><path class="i" d="M18.5 5.5 H29.5"/></g><path class="i" d="M35 16.5 L38 13.5"/><g data-part="hand"><path class="ko i" d="M24 27.5 V19"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M39 27.5 A15 15 0 0 1 24 42.5 A15 15 0 0 1 9 27.5 A15 15 0 0 1 24 12.5 A15 15 0 0 1 39 27.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><g data-part="crown"><path d="M24 12.5 V5.5" fill="none" stroke="#FF8A3D"/><path d="M18.5 5.5 H29.5" fill="none" stroke="#FF8A3D"/></g><path d="M35 16.5 L38 13.5" fill="none" stroke="#FF8A3D"/><g data-part="hand"><path d="M24 27.5 V19" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {crown: null, hand: null},
  motion: [{verb: "press", part: "crown", depth: 2.2}, {verb: "spin", part: "hand", pivot: [24, 27.5], turns: 1, duration: 950, sound: "whirr", delay: 120}],
};
