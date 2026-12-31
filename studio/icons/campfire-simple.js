// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "campfire-simple",
  label: "Campfire simple",
  group: "Weather & nature",
  story: "Shakes",
  color: "#FF7A1A",
  simple: "campfire",
  line: `<g data-part="flame"><path class="s" d="M22.56 2.96 C23.64 8.36 34.8 12.32 34.8 20.96 C34.8 26.72 29.98 31.04 24 31.04 C18.02 31.04 13.2 26.72 13.2 20.96 C13.2 17 15.36 13.98 17.74 11.82 C18.1 13.76 18.96 15.06 20.4 15.78 C22.78 12.32 23.28 7.64 22.56 2.96 Z"/></g><path d="M7 36 L41 43.5 M41 36 L7 43.5"/>`,
  glyph: `<g data-part="flame"><path class="b" d="M22.56 2.96 C23.64 8.36 34.8 12.32 34.8 20.96 C34.8 26.72 29.98 31.04 24 31.04 C18.02 31.04 13.2 26.72 13.2 20.96 C13.2 17 15.36 13.98 17.74 11.82 C18.1 13.76 18.96 15.06 20.4 15.78 C22.78 12.32 23.28 7.64 22.56 2.96 Z"/></g><path class="i" d="M7 36 L41 43.5"/><path class="i" d="M41 36 L7 43.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="flame"><path d="M22.56 2.96 C23.64 8.36 34.8 12.32 34.8 20.96 C34.8 26.72 29.98 31.04 24 31.04 C18.02 31.04 13.2 26.72 13.2 20.96 C13.2 17 15.36 13.98 17.74 11.82 C18.1 13.76 18.96 15.06 20.4 15.78 C22.78 12.32 23.28 7.64 22.56 2.96 Z" fill="#FF7A1A" stroke="#FF7A1A"/></g><path d="M7 36 L41 43.5" fill="none" stroke="#FF7A1A"/><path d="M41 36 L7 43.5" fill="none" stroke="#FF7A1A"/></g></svg>`,
  parts: {flame: null},
  motion: [{verb: "ring", part: "flame", pivot: [24, 32], style: "rattle", amp: 3, tone: "none", sfx: "fire"}],
};
