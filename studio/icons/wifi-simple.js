// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wifi-simple",
  label: "Wi-Fi simple",
  group: "AI & hardware",
  story: "Signal ripples up from the dot",
  color: "#1E9BF0",
  body: "ui",
  size: 0.8,
  simple: "wifi",
  line: `<g data-part="far"><path class="liq" d="M5 19c11-10.5 27-10.5 38 0"/></g><g data-part="mid"><path class="liq" d="M12.5 27.5c6.8-6 16.2-6 23 0"/></g><g data-part="dot"><circle class="pt" cx="24" cy="36.5" r="3"/></g>`,
  glyph: `<g data-part="far"><path class="i o" d="M5 19c11-10.5 27-10.5 38 0"/></g><g data-part="mid"><path class="i o" d="M12.5 27.5c6.8-6 16.2-6 23 0"/></g><g data-part="dot"><circle class="pt" cx="24" cy="36.5" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="far"><path d="M5 19c11-10.5 27-10.5 38 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g><g data-part="mid"><path d="M12.5 27.5c6.8-6 16.2-6 23 0" fill="none" stroke="#1E9BF0" stroke-width="4.8"/></g><g data-part="dot"><circle cx="24" cy="36.5" r="3" fill="#1E9BF0"/></g></g></svg>`,
  parts: {far: null, mid: null, dot: null},
  motion: [{verb: "pop", sfx: "signal", part: "dot", scale: 1.3, tone: "none"}, {verb: "pop", sfx: "none", part: "mid", scale: 1.12, origin: "50% 100%", delay: 150, tone: "none"}, {verb: "pop", sfx: "none", part: "far", scale: 1.1, origin: "50% 100%", delay: 300, tone: "pop"}],
};
