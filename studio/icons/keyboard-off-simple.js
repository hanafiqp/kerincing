// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keyboard-off-simple",
  label: "Keyboard off simple",
  group: "Basic devices",
  story: "Keys clatter, line strikes it out",
  color: "#F472B6",
  accent: "#FFC83D",
  body: "plastic",
  size: 1.1,
  simple: "keyboard-off",
  line: `<g data-part="base"><path class="s" d="M17.25 8 L39.25 8.01 L40.21 8.15 L41.14 8.48 L41.78 8.84 L42.54 9.46 L43.16 10.22 L43.62 11.09 L43.9 12.02 L43.99 12.75 L44 34.75"/><path class="s" d="M30.75 40 L8.75 39.99 L8.02 39.9 L7.09 39.62 L6.22 39.16 L5.46 38.54 L4.84 37.78 L4.48 37.14 L4.15 36.21 L4.01 35.25 L4 13.25"/><circle class="pt" cx="27.7" cy="16.5" r="2.4"/><circle class="pt" cx="35" cy="16.5" r="2.4"/><path d="M17 31.8 L22.75 31.8"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/><circle class="ko pt" cx="13" cy="16.5" r="2.4"/><circle class="ko pt" cx="20.3" cy="16.5" r="2.4"/><circle class="ko pt" cx="27.7" cy="16.5" r="2.4"/><circle class="ko pt" cx="35" cy="16.5" r="2.4"/><circle class="ko pt" cx="16.6" cy="24" r="2.4"/><circle class="ko pt" cx="24" cy="24" r="2.4"/><circle class="ko pt" cx="31.4" cy="24" r="2.4"/><path class="ko i" d="M17 31.8 H31"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#F472B6" stroke="#F472B6"/><circle cx="13" cy="16.5" r="2.4" fill="#fff"/><circle cx="20.3" cy="16.5" r="2.4" fill="#fff"/><circle cx="27.7" cy="16.5" r="2.4" fill="#fff"/><circle cx="35" cy="16.5" r="2.4" fill="#fff"/><circle cx="16.6" cy="24" r="2.4" fill="#fff"/><circle cx="24" cy="24" r="2.4" fill="#fff"/><circle cx="31.4" cy="24" r="2.4" fill="#fff"/><path d="M17 31.8 H31" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
