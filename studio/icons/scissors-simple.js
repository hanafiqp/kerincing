// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scissors-simple",
  label: "Scissors simple",
  group: "Editing & text",
  story: "Opens and shuts",
  color: "#FF5257",
  simple: "scissors",
  line: `<g data-part="pieceA"><path class="liq" d="M18.3 36 A6.3 6.3 0 0 1 12 42.3 A6.3 6.3 0 0 1 5.7 36 A6.3 6.3 0 0 1 12 29.7 A6.3 6.3 0 0 1 18.3 36 Z"/><path class="liq" d="M15.6 30.8 L33 5.5"/></g><g data-part="pieceB"><path class="liq" d="M42.3 36 A6.3 6.3 0 0 1 36 42.3 A6.3 6.3 0 0 1 29.7 36 A6.3 6.3 0 0 1 36 29.7 A6.3 6.3 0 0 1 42.3 36 Z"/><path class="liq" d="M32.4 30.8 L15 5.5"/></g>`,
  glyph: `<g data-part="pieceA"><path class="i o" d="M18.3 36 A6.3 6.3 0 0 1 12 42.3 A6.3 6.3 0 0 1 5.7 36 A6.3 6.3 0 0 1 12 29.7 A6.3 6.3 0 0 1 18.3 36 Z"/><path class="i o" d="M15.6 30.8 L33 5.5"/></g><g data-part="pieceB"><path class="i o" d="M42.3 36 A6.3 6.3 0 0 1 36 42.3 A6.3 6.3 0 0 1 29.7 36 A6.3 6.3 0 0 1 36 29.7 A6.3 6.3 0 0 1 42.3 36 Z"/><path class="i o" d="M32.4 30.8 L15 5.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pieceA"><path d="M18.3 36 A6.3 6.3 0 0 1 12 42.3 A6.3 6.3 0 0 1 5.7 36 A6.3 6.3 0 0 1 12 29.7 A6.3 6.3 0 0 1 18.3 36 Z" fill="none" stroke="#FF5257" stroke-width="4.8"/><path d="M15.6 30.8 L33 5.5" fill="none" stroke="#FF5257" stroke-width="4.8"/></g><g data-part="pieceB"><path d="M42.3 36 A6.3 6.3 0 0 1 36 42.3 A6.3 6.3 0 0 1 29.7 36 A6.3 6.3 0 0 1 36 29.7 A6.3 6.3 0 0 1 42.3 36 Z" fill="none" stroke="#FF5257" stroke-width="4.8"/><path d="M32.4 30.8 L15 5.5" fill="none" stroke="#FF5257" stroke-width="4.8"/></g></g></svg>`,
  parts: {pieceA: null, pieceB: null},
  motion: [{verb: "open", part: "pieceA", hinge: [24, 18.6], angle: 9, hold: 160, sfx: "snip"}, {verb: "open", part: "pieceB", hinge: [24, 18.6], angle: -9, hold: 160, sfx: "none"}],
};
