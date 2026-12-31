// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "broom-simple",
  label: "Broom simple",
  group: "Housekeeping",
  story: "Broom sweeps, dust puffs fly",
  color: "#F59F00",
  simple: "broom",
  line: `<g data-part="broom"><path class="s" d="M15.56 20.11 C18.74 16.93 22.63 16.58 25.11 19.05 L29.35 23.29 C31.82 25.77 31.47 29.66 28.29 32.84 L20.86 44.51 L3.89 27.54 Z"/><path d="M40.66 7.74 L27.23 21.17 M15.56 20.11 L28.29 32.84 M21.93 26.47 L12.38 36.02"/></g>`,
  glyph: `<g data-part="broom"><path class="b" d="M15.56 20.11 C18.74 16.93 22.63 16.58 25.11 19.05 L29.35 23.29 C31.82 25.77 31.47 29.66 28.29 32.84 L20.86 44.51 L3.89 27.54 Z"/><path class="i" d="M40.66 7.74 L27.23 21.17"/><path class="ko i" d="M15.56 20.11 L28.29 32.84"/><path class="ko i" d="M21.93 26.47 L12.38 36.02"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="broom"><path d="M15.56 20.11 C18.74 16.93 22.63 16.58 25.11 19.05 L29.35 23.29 C31.82 25.77 31.47 29.66 28.29 32.84 L20.86 44.51 L3.89 27.54 Z" fill="#F59F00" stroke="#F59F00"/><path d="M40.66 7.74 L27.23 21.17" fill="none" stroke="#F59F00"/><path d="M15.56 20.11 L28.29 32.84" fill="none" stroke="#fff"/><path d="M21.93 26.47 L12.38 36.02" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {broom: null},
  motion: [{verb: "ring", part: "broom", pivot: [41, 7], amp: 8, cycles: 3, tone: "none", sfx: "rustle"}],
};
