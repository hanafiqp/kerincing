// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "robe-hook-simple",
  label: "Robe hook simple",
  group: "Hotel room",
  story: "Robe swings on the brass hook",
  color: "#4AA3F0",
  simple: "robe-hook",
  line: `<g data-part="robe"><path class="s" d="M24 12.5 L33.5 17 L39 43.5 H9 L14.5 17 Z"/><path d="M17.5 15.5 L24 26 L30.5 15.5 M24 26 V43.5"/></g><path d="M15 4.5 H33 M24 4.5 V12.5"/>`,
  glyph: `<g data-part="robe"><path class="b" d="M24 12.5 L33.5 17 L39 43.5 H9 L14.5 17 Z"/><path class="ko i" d="M17.5 15.5 L24 26 L30.5 15.5"/><path class="ko i" d="M24 26 V43.5"/></g><path class="i" d="M15 4.5 H33"/><path class="i" d="M24 4.5 V12.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="robe"><path d="M24 12.5 L33.5 17 L39 43.5 H9 L14.5 17 Z" fill="#4AA3F0" stroke="#4AA3F0"/><path d="M17.5 15.5 L24 26 L30.5 15.5" fill="none" stroke="#fff"/><path d="M24 26 V43.5" fill="none" stroke="#fff"/></g><path d="M15 4.5 H33" fill="none" stroke="#4AA3F0"/><path d="M24 4.5 V12.5" fill="none" stroke="#4AA3F0"/></g></svg>`,
  parts: {robe: null},
  motion: [{verb: "ring", part: "robe", pivot: [24, 15], style: "swing", amp: 12, cycles: 3, tone: "none", sfx: "rustle"}],
};
