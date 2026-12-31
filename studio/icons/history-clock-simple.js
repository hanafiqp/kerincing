// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "history-clock-simple",
  label: "History simple",
  group: "Time",
  story: "Hands and arrow wind time back",
  color: "#D35BD8",
  simple: "history-clock",
  line: `<g data-part="rim"><path class="liq" d="M8.5 6.5 V17 H19 M9 17 A17.5 17.5 0 1 1 7.8 27"/></g><g data-part="hands"><path class="liq" d="M25 14.5 V24 L31.5 27.7"/></g>`,
  glyph: `<g data-part="rim"><path class="i o" d="M8.5 6.5 V17 H19"/><path class="i o" d="M9 17 A17.5 17.5 0 1 1 7.8 27"/></g><g data-part="hands"><path class="i o" d="M25 14.5 V24 L31.5 27.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="rim"><path d="M8.5 6.5 V17 H19" fill="none" stroke="#D35BD8" stroke-width="4.8"/><path d="M9 17 A17.5 17.5 0 1 1 7.8 27" fill="none" stroke="#D35BD8" stroke-width="4.8"/></g><g data-part="hands"><path d="M25 14.5 V24 L31.5 27.7" fill="none" stroke="#D35BD8" stroke-width="4.8"/></g></g></svg>`,
  parts: {rim: null, hands: null},
  motion: [{verb: "spin", part: "hands", pivot: [25, 24], dir: -1, turns: 2, duration: 1000, sound: "whirr"}, {verb: "spin", part: "rim", pivot: [25, 24], dir: -1, turns: 1, duration: 1000, sound: "none"}],
};
