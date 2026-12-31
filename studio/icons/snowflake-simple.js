// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "snowflake-simple",
  label: "Snowflake simple",
  group: "Weather & nature",
  story: "Snowflake twirls round and settles",
  color: "#22B4E6",
  simple: "snowflake",
  line: `<g data-part="flake"><path class="s" d="M18 41 L24 35 L30 41"/><path d="M24 4.5 L24 43.5 M18 7 L24 13 L30 7"/><path d="M40.89 14.25 L7.11 33.75 M35.72 10.3 L33.53 18.5 L41.72 20.7 M6.28 27.3 L14.47 29.5 L12.28 37.7"/><path d="M40.89 33.75 L7.11 14.25 M41.72 27.3 L33.53 29.5 L35.72 37.7 M12.28 10.3 L14.47 18.5 L6.28 20.7"/></g>`,
  glyph: `<g data-part="flake"><path class="b" d="M18 41 L24 35 L30 41 Z"/><path class="i" d="M24 4.5 L24 43.5"/><path class="i" d="M18 7 L24 13 L30 7"/><path class="i" d="M40.89 14.25 L7.11 33.75"/><path class="i" d="M35.72 10.3 L33.53 18.5 L41.72 20.7"/><path class="i" d="M6.28 27.3 L14.47 29.5 L12.28 37.7"/><path class="i" d="M40.89 33.75 L7.11 14.25"/><path class="i" d="M41.72 27.3 L33.53 29.5 L35.72 37.7"/><path class="i" d="M12.28 10.3 L14.47 18.5 L6.28 20.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="flake"><path d="M18 41 L24 35 L30 41 Z" fill="#22B4E6" stroke="#22B4E6"/><path d="M24 4.5 L24 43.5" fill="none" stroke="#22B4E6"/><path d="M18 7 L24 13 L30 7" fill="none" stroke="#22B4E6"/><path d="M40.89 14.25 L7.11 33.75" fill="none" stroke="#22B4E6"/><path d="M35.72 10.3 L33.53 18.5 L41.72 20.7" fill="none" stroke="#22B4E6"/><path d="M6.28 27.3 L14.47 29.5 L12.28 37.7" fill="none" stroke="#22B4E6"/><path d="M40.89 33.75 L7.11 14.25" fill="none" stroke="#22B4E6"/><path d="M41.72 27.3 L33.53 29.5 L35.72 37.7" fill="none" stroke="#22B4E6"/><path d="M12.28 10.3 L14.47 18.5 L6.28 20.7" fill="none" stroke="#22B4E6"/></g></g></svg>`,
  parts: {flake: null},
  motion: [{verb: "spin", part: "flake", pivot: [24, 24], turns: 0.5, duration: 1500, sound: "whoosh"}],
};
