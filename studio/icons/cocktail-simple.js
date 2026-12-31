// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cocktail-simple",
  label: "Cocktail simple",
  group: "Restaurant & bar",
  story: "Swings",
  color: "#FF66B3",
  simple: "cocktail",
  line: `<path class="s" d="M6 10 H42 L24 29 Z"/><path d="M24 29 V43 M15.5 43 H32.5"/><g data-part="garnish"><path d="M23.5 18 L30.5 4.5"/><circle class="pt" cx="23.2" cy="18.2" r="3"/></g>`,
  glyph: `<path class="b" d="M6 10 H42 L24 29 Z"/><path class="i" d="M24 29 V43"/><path class="i" d="M15.5 43 H32.5"/><g data-part="garnish"><path class="i" d="M27.79 9.73 L30.5 4.5"/><path class="ko i" d="M23.5 18 L27.79 9.73"/><circle class="ko pt" cx="23.2" cy="18.2" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10 H42 L24 29 Z" fill="#FF66B3" stroke="#FF66B3"/><path d="M24 29 V43" fill="none" stroke="#FF66B3"/><path d="M15.5 43 H32.5" fill="none" stroke="#FF66B3"/><g data-part="garnish"><path d="M27.79 9.73 L30.5 4.5" fill="none" stroke="#FF66B3"/><path d="M23.5 18 L27.79 9.73" fill="none" stroke="#fff"/><circle cx="23.2" cy="18.2" r="3" fill="#fff"/></g></g></svg>`,
  parts: {garnish: null},
  motion: [{verb: "ring", part: "garnish", pivot: [23.5, 18], amp: 14, cycles: 2, tone: "none", sfx: "water"}],
};
