// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-rack-simple",
  label: "Server rack simple",
  group: "Infrastructure",
  story: "Lights blink in the rack",
  color: "#5B6BD6",
  accent: "#A3B1CC",
  body: "metal",
  size: 7,
  simple: "server-rack",
  line: `<g data-part="rack"><path class="s" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V33.5 A5 5 0 0 1 35 38.5 H13 A5 5 0 0 1 8 33.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path d="M8 15.8 H40 M8 27.2 H40"/></g><g data-part="feet"><path d="M15 38.5 V43.5 M33 38.5 V43.5"/></g>`,
  glyph: `<g data-part="rack"><path class="b" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V33.5 A5 5 0 0 1 35 38.5 H13 A5 5 0 0 1 8 33.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path class="ko i" d="M8 15.8 H40"/><path class="ko i" d="M8 27.2 H40"/></g><g data-part="feet"><path class="i" d="M15 38.5 V43.5"/><path class="i" d="M33 38.5 V43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="rack"><path d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V33.5 A5 5 0 0 1 35 38.5 H13 A5 5 0 0 1 8 33.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#5B6BD6" stroke="#5B6BD6"/><path d="M8 15.8 H40" fill="none" stroke="#fff"/><path d="M8 27.2 H40" fill="none" stroke="#fff"/></g><g data-part="feet"><path d="M15 38.5 V43.5" fill="none" stroke="#5B6BD6"/><path d="M33 38.5 V43.5" fill="none" stroke="#5B6BD6"/></g></g></svg>`,
  parts: {rack: null, feet: null},
  motion: [{verb: "press", part: "rack", depth: 1.6, sfx: "beep"}],
};
