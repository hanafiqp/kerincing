// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hammer-star-simple",
  label: "Hammer star simple",
  group: "Tool actions",
  story: "Hammer knocks, star twirls",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.7,
  simple: "hammer-star",
  line: `<g data-part="base"><path class="s" d="M6.04 5.56 H23.64 C30.68 5.56 35.08 9.08 37.28 15.68 C32.44 13.48 28.48 13.92 25.4 17 H6.04 Z"/><path d="M13.96 17 V34.16 A3.52 3.52 0 0 0 17.48 37.68 A3.52 3.52 0 0 0 21.44 34.16 V17"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.04 5.56 H23.64 C30.68 5.56 35.08 9.08 37.28 15.68 C32.44 13.48 28.48 13.92 25.4 17 H6.04 Z"/><path class="i" d="M13.96 17 V34.16 A3.52 3.52 0 0 0 17.48 37.68 A3.52 3.52 0 0 0 21.44 34.16 V17"/></g><g data-part="mark"><path class="b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.04 5.56 H23.64 C30.68 5.56 35.08 9.08 37.28 15.68 C32.44 13.48 28.48 13.92 25.4 17 H6.04 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M13.96 17 V34.16 A3.52 3.52 0 0 0 17.48 37.68 A3.52 3.52 0 0 0 21.44 34.16 V17" fill="none" stroke="#FF8A3D"/></g><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "knock", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
