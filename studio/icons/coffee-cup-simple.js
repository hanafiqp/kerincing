// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-simple",
  label: "Coffee cup simple",
  group: "Food & drink",
  story: "Swings, then slides out and back",
  color: "#F26B3A",
  simple: "coffee-cup",
  line: `<g data-part="cup"><path class="s" d="M8 18h26v13a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31Z"/><path d="M34 22h2.5a5.5 5.5 0 0 1 0 11h-2.7"/></g><g data-part="steam1"><path d="M16 6v5"/></g><g data-part="steam2"><path d="M26 6v5"/></g>`,
  glyph: `<g data-part="cup"><path class="b" d="M8 18h26v13a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31Z"/><path class="i" d="M34 22h2.5a5.5 5.5 0 0 1 0 11h-2.7"/></g><g data-part="steam1"><path class="i" d="M16 6v5"/></g><g data-part="steam2"><path class="i" d="M26 6v5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cup"><path d="M8 18h26v13a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M34 22h2.5a5.5 5.5 0 0 1 0 11h-2.7" fill="none" stroke="#F26B3A"/></g><g data-part="steam1"><path d="M16 6v5" fill="none" stroke="#F26B3A"/></g><g data-part="steam2"><path d="M26 6v5" fill="none" stroke="#F26B3A"/></g></g></svg>`,
  parts: {cup: null, steam1: null, steam2: null},
  motion: [{verb: "ring", part: "cup", pivot: [21, 41], amp: 4, cycles: 2, pitch: 2794}, {verb: "slide", part: "steam1", by: [0, -2.2], hold: 160, delay: 80, sfx: "none"}, {verb: "slide", part: "steam2", by: [0, -2.2], hold: 160, delay: 260, sfx: "none"}],
};
