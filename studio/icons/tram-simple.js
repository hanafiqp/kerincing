// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tram-simple",
  label: "Tram simple",
  group: "Vehicles",
  story: "Lights up, then swings",
  color: "#FFB020",
  simple: "tram",
  line: `<g data-part="tram"><path class="s" d="M15 12.5 H33 A5 5 0 0 1 38 17.5 V31 A5 5 0 0 1 33 36 H15 A5 5 0 0 1 10 31 V17.5 A5 5 0 0 1 15 12.5 Z"/><g data-part="spark"><path d="M13 5 H35 M24 5 V12.5"/></g><path d="M10 24.5 H38 M17 36 V43 M31 36 V43"/><circle class="pt" cx="24" cy="30.3" r="2.4"/></g><path d="M7 43 H41"/>`,
  glyph: `<g data-part="tram"><path class="b" d="M15 12.5 H33 A5 5 0 0 1 38 17.5 V31 A5 5 0 0 1 33 36 H15 A5 5 0 0 1 10 31 V17.5 A5 5 0 0 1 15 12.5 Z"/><g data-part="spark"><path class="i" d="M13 5 H35"/><path class="i" d="M24 5 V12.5"/></g><path class="i" d="M17 36 V43"/><path class="i" d="M31 36 V43"/><path class="ko i" d="M10 24.5 H38"/><circle class="ko pt" cx="24" cy="30.3" r="2.4"/></g><path class="i" d="M7 43 H41"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tram"><path d="M15 12.5 H33 A5 5 0 0 1 38 17.5 V31 A5 5 0 0 1 33 36 H15 A5 5 0 0 1 10 31 V17.5 A5 5 0 0 1 15 12.5 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="spark"><path d="M13 5 H35" fill="none" stroke="#FFB020"/><path d="M24 5 V12.5" fill="none" stroke="#FFB020"/></g><path d="M17 36 V43" fill="none" stroke="#FFB020"/><path d="M31 36 V43" fill="none" stroke="#FFB020"/><path d="M10 24.5 H38" fill="none" stroke="#fff"/><circle cx="24" cy="30.3" r="2.4" fill="#fff"/></g><path d="M7 43 H41" fill="none" stroke="#FFB020"/></g></svg>`,
  parts: {tram: null, spark: "tram"},
  motion: [{verb: "light", glow: "spark", flicker: true, hold: 200, tone: "none"}, {verb: "ring", part: "tram", pivot: [24, 43], amp: 3, cycles: 2, tone: "none", sfx: "tram-bell", delay: 100}],
};
