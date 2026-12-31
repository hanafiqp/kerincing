// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "play-button-simple",
  label: "Play simple",
  group: "Media controls",
  story: "Pops",
  color: "#22C55E",
  simple: "play-button",
  line: `<g data-part="tri"><path class="s" d="M11 9.5v29a2.5 2.5 0 0 0 3.8 2.1l23-14.5a2.5 2.5 0 0 0 0-4.2l-23-14.5a2.5 2.5 0 0 0-3.8 2.1Z"/></g>`,
  glyph: `<g data-part="tri"><path class="b" d="M11 9.5v29a2.5 2.5 0 0 0 3.8 2.1l23-14.5a2.5 2.5 0 0 0 0-4.2l-23-14.5a2.5 2.5 0 0 0-3.8 2.1Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tri"><path d="M11 9.5v29a2.5 2.5 0 0 0 3.8 2.1l23-14.5a2.5 2.5 0 0 0 0-4.2l-23-14.5a2.5 2.5 0 0 0-3.8 2.1Z" fill="#22C55E" stroke="#22C55E"/></g></g></svg>`,
  parts: {tri: null},
  motion: [{verb: "pop", part: "tri", scale: 1.15, tone: "none", sfx: "music"}],
};
