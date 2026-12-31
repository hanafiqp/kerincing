// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thumbs-down-simple",
  label: "Thumbs down simple",
  group: "Hands",
  story: "Thumb drops",
  color: "#FFB067",
  accent: "#FF5263",
  body: "creature",
  size: 0.5,
  simple: "thumbs-down",
  line: `<g data-part="all"><path class="s" d="M13 26.5 L20.5 42 C24.5 42 27 39.5 27 35.5 L27 29 L37.5 29 C41 29 43.6 26.2 43 22.7 L41 10.5 C40.5 7.8 38.3 6 35.5 6 L13 6"/><path class="s" d="M13 26.5 L8.5 26.5 C6.3 26.5 4.5 24.7 4.5 22.5 L4.5 10 C4.5 7.8 6.3 6 8.5 6 L13 6 Z"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M13 26.5 L20.5 42 C24.5 42 27 39.5 27 35.5 L27 29 L37.5 29 C41 29 43.6 26.2 43 22.7 L41 10.5 C40.5 7.8 38.3 6 35.5 6 L13 6"/><path class="gap b" d="M13 26.5 L8.5 26.5 C6.3 26.5 4.5 24.7 4.5 22.5 L4.5 10 C4.5 7.8 6.3 6 8.5 6 L13 6 Z"/><path class="b" d="M13 26.5 L8.5 26.5 C6.3 26.5 4.5 24.7 4.5 22.5 L4.5 10 C4.5 7.8 6.3 6 8.5 6 L13 6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M13 26.5 L20.5 42 C24.5 42 27 39.5 27 35.5 L27 29 L37.5 29 C41 29 43.6 26.2 43 22.7 L41 10.5 C40.5 7.8 38.3 6 35.5 6 L13 6" fill="#FFB067" stroke="#FFB067"/><path d="M13 26.5 L8.5 26.5 C6.3 26.5 4.5 24.7 4.5 22.5 L4.5 10 C4.5 7.8 6.3 6 8.5 6 L13 6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M13 26.5 L8.5 26.5 C6.3 26.5 4.5 24.7 4.5 22.5 L4.5 10 C4.5 7.8 6.3 6 8.5 6 L13 6 Z" fill="#FFB067" stroke="#FFB067"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [12, 6], amp: 10, cycles: 2, tone: "none", sfx: "deny"}],
};
