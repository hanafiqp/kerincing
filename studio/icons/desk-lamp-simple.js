// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "desk-lamp-simple",
  label: "Desk lamp simple",
  group: "Room",
  story: "Switch clicks, lamp lights the desk",
  color: "#FF6F61",
  simple: "desk-lamp",
  line: `<path class="s" d="M22.1 28.66 C16.09 22.65 16.44 15.93 20.69 11.69 C24.93 7.44 31.65 7.09 37.66 13.1 Z"/><path d="M5 42.5 H24 M14 42.5 L8.5 25 L20.7 11.7"/><g data-part="beam"><path d="M34 31.5 L36 35 M40.5 25 L44 27"/></g>`,
  glyph: `<path class="b" d="M22.1 28.66 C16.09 22.65 16.44 15.93 20.69 11.69 C24.93 7.44 31.65 7.09 37.66 13.1 Z"/><path class="i" d="M5 42.5 H24"/><path class="i" d="M14 42.5 L8.5 25 L20.7 11.7"/><g data-part="beam"><path class="i" d="M34 31.5 L36 35"/><path class="i" d="M40.5 25 L44 27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22.1 28.66 C16.09 22.65 16.44 15.93 20.69 11.69 C24.93 7.44 31.65 7.09 37.66 13.1 Z" fill="#FF6F61" stroke="#FF6F61"/><path d="M5 42.5 H24" fill="none" stroke="#FF6F61"/><path d="M14 42.5 L8.5 25 L20.7 11.7" fill="none" stroke="#FF6F61"/><g data-part="beam"><path d="M34 31.5 L36 35" fill="none" stroke="#FF6F61"/><path d="M40.5 25 L44 27" fill="none" stroke="#FF6F61"/></g></g></svg>`,
  parts: {beam: null},
  motion: [{verb: "light", glow: "beam", hold: 800, tone: "none", sfx: "click"}],
};
