// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-rate-simple",
  label: "Heart rate simple",
  group: "Health",
  story: "Pulse spikes as the heart beats",
  color: "#FF4F7B",
  simple: "heart-rate",
  line: `<g data-part="heart"><path class="s" d="M24 42 L8 26.5 A10.4 10.4 0 0 1 22.7 11.8 L24 13.1 L25.3 11.8 A10.4 10.4 0 0 1 40 26.5 Z"/></g><g data-part="spike"><path d="M13.5 24 H18.5 L22 18.5 L26.5 30 L29.5 24 H34.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M24 42 L8 26.5 A10.4 10.4 0 0 1 22.7 11.8 L24 13.1 L25.3 11.8 A10.4 10.4 0 0 1 40 26.5 Z"/></g><g data-part="spike"><path class="ko i" d="M13.5 24 H18.5 L22 18.5 L26.5 30 L29.5 24 H34.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M24 42 L8 26.5 A10.4 10.4 0 0 1 22.7 11.8 L24 13.1 L25.3 11.8 A10.4 10.4 0 0 1 40 26.5 Z" fill="#FF4F7B" stroke="#FF4F7B"/></g><g data-part="spike"><path d="M13.5 24 H18.5 L22 18.5 L26.5 30 L29.5 24 H34.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {heart: null, spike: null},
  motion: [{verb: "pop", sfx: "heartbeat", part: "heart", scale: 1.08, beats: 2, gap: 140, tone: "none"}, {verb: "pop", part: "spike", scale: 1.08, beats: 2, gap: 140, tone: "none"}],
};
