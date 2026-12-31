// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "taxi-simple",
  label: "Taxi simple",
  group: "Transport",
  story: "Roof sign and headlights blink: for hire",
  color: "#FFC21A",
  simple: "taxi",
  line: `<path class="s" d="M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z"/><g data-part="signGlow"><path d="M17 12 V5 H31 V12"/></g><path d="M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23 M11 38 V43 M37 38 V43"/><g data-part="lampL"><circle class="pt" cx="14" cy="30.5" r="2.6"/></g><g data-part="lampR"><circle class="pt" cx="34" cy="30.5" r="2.6"/></g>`,
  glyph: `<path class="b" d="M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z"/><g data-part="signGlow"><path class="i" d="M17 12 V5 H31 V12"/></g><path class="i" d="M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23"/><path class="i" d="M11 38 V43"/><path class="i" d="M37 38 V43"/><g data-part="lampL"><circle class="ko pt" cx="14" cy="30.5" r="2.6"/></g><g data-part="lampR"><circle class="ko pt" cx="34" cy="30.5" r="2.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38 V27.5 C6 24.6 7.4 23 10 23 H38 C40.6 23 42 24.6 42 27.5 V38 Z" fill="#FFC21A" stroke="#FFC21A"/><g data-part="signGlow"><path d="M17 12 V5 H31 V12" fill="none" stroke="#FFC21A"/></g><path d="M10 23 L13.4 14.4 A4 4 0 0 1 17 12 H31 A4 4 0 0 1 34.6 14.4 L38 23" fill="none" stroke="#FFC21A"/><path d="M11 38 V43" fill="none" stroke="#FFC21A"/><path d="M37 38 V43" fill="none" stroke="#FFC21A"/><g data-part="lampL"><circle cx="14" cy="30.5" r="2.6" fill="#fff"/></g><g data-part="lampR"><circle cx="34" cy="30.5" r="2.6" fill="#fff"/></g></g></svg>`,
  parts: {signGlow: null, lampL: null, lampR: null},
  motion: [{verb: "light", sfx: "horn", glow: ["signGlow", "lampL", "lampR"], blink: 2, hold: 500, tone: "ping"}],
};
