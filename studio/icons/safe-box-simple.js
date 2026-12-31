// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "safe-box-simple",
  label: "Safe simple",
  group: "Payments",
  story: "Ticks round",
  color: "#E0453F",
  body: "metal",
  size: 1.8,
  simple: "safe-box",
  line: `<path class="s" d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V33.5 A5 5 0 0 1 38 38.5 H10 A5 5 0 0 1 5 33.5 V10.5 A5 5 0 0 1 10 5.5 Z"/><g data-part="dial"><path class="s lt" d="M29.2 22 A5.2 5.2 0 0 1 24 27.2 A5.2 5.2 0 0 1 18.8 22 A5.2 5.2 0 0 1 24 16.8 A5.2 5.2 0 0 1 29.2 22 Z"/><path d="M20.3 18.3 L16.6 14.6 M27.7 18.3 L31.4 14.6 M20.3 25.7 L16.6 29.4 M27.7 25.7 L31.4 29.4"/></g><path d="M13 38.5 V43 M35 38.5 V43"/>`,
  glyph: `<path class="b" d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V33.5 A5 5 0 0 1 38 38.5 H10 A5 5 0 0 1 5 33.5 V10.5 A5 5 0 0 1 10 5.5 Z"/><path class="i" d="M13 38.5 V43"/><path class="i" d="M35 38.5 V43"/><g data-part="dial"><path class="ko i" d="M29.2 22 A5.2 5.2 0 0 1 24 27.2 A5.2 5.2 0 0 1 18.8 22 A5.2 5.2 0 0 1 24 16.8 A5.2 5.2 0 0 1 29.2 22 Z"/><path class="ko i" d="M20.3 18.3 L16.6 14.6"/><path class="ko i" d="M27.7 18.3 L31.4 14.6"/><path class="ko i" d="M20.3 25.7 L16.6 29.4"/><path class="ko i" d="M27.7 25.7 L31.4 29.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V33.5 A5 5 0 0 1 38 38.5 H10 A5 5 0 0 1 5 33.5 V10.5 A5 5 0 0 1 10 5.5 Z" fill="#E0453F" stroke="#E0453F"/><path d="M13 38.5 V43" fill="none" stroke="#E0453F"/><path d="M35 38.5 V43" fill="none" stroke="#E0453F"/><g data-part="dial"><path d="M29.2 22 A5.2 5.2 0 0 1 24 27.2 A5.2 5.2 0 0 1 18.8 22 A5.2 5.2 0 0 1 24 16.8 A5.2 5.2 0 0 1 29.2 22 Z" fill="none" stroke="#fff"/><path d="M20.3 18.3 L16.6 14.6" fill="none" stroke="#fff"/><path d="M27.7 18.3 L31.4 14.6" fill="none" stroke="#fff"/><path d="M20.3 25.7 L16.6 29.4" fill="none" stroke="#fff"/><path d="M27.7 25.7 L31.4 29.4" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {dial: null},
  motion: [{verb: "spin", part: "dial", pivot: [24, 22], style: "tick", step: 45, steps: 3}],
};
