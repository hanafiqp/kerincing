// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "activity-pulse-simple",
  label: "Activity simple",
  group: "Charts",
  story: "The line goes flat, then beats twice",
  color: "#FF7043",
  body: "ui",
  size: 0.7,
  simple: "activity-pulse",
  line: `<g data-part="pulse"><path class="liq" d="M4 25 H12 L18.5 8.5 L29 40.5 L35.5 25 H44"/></g>`,
  glyph: `<g data-part="pulse"><path class="i o" d="M4 25 H12 L18.5 8.5 L29 40.5 L35.5 25 H44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pulse"><path d="M4 25 H12 L18.5 8.5 L29 40.5 L35.5 25 H44" fill="none" stroke="#FF7043" stroke-width="4.8"/></g></g></svg>`,
  parts: {pulse: null},
  motion: [{verb: "open", part: "pulse", hinge: [24, 26], mode: "fold", fold: 0.38, hold: 0, delay: 0, sfx: "heartbeat", sfxAt: 300}, {verb: "open", part: "pulse", hinge: [24, 26], mode: "fold", fold: 0.38, hold: 0, delay: 560, sfx: "none", sfxAt: 300}, {verb: "press", part: "pulse", depth: 1, delay: 1180, sfx: "none"}],
};
