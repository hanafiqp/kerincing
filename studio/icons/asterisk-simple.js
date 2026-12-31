// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "asterisk-simple",
  label: "Asterisk simple",
  group: "Basics",
  story: "Twirls and twinkles",
  color: "#FF6FA5",
  body: "ui",
  size: 0.7,
  simple: "asterisk",
  line: `<g data-part="sign"><path class="liq" d="M40.37 33.45 L7.63 14.55 M24 42.9 L24 5.1 M7.63 33.45 L40.37 14.55"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M40.37 33.45 L7.63 14.55"/><path class="i o" d="M24 42.9 L24 5.1"/><path class="i o" d="M7.63 33.45 L40.37 14.55"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M40.37 33.45 L7.63 14.55" fill="none" stroke="#FF6FA5" stroke-width="4.8"/><path d="M24 42.9 L24 5.1" fill="none" stroke="#FF6FA5" stroke-width="4.8"/><path d="M7.63 33.45 L40.37 14.55" fill="none" stroke="#FF6FA5" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "spin", part: "sign", pivot: [24, 24], turns: 1, duration: 760, sfx: "twirl"}],
};
