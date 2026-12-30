// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "roulette-wheel", label: "Roulette wheel", group: "Games & toys", story: "Round and round it goes", color: "#FF5263", accent: "#FFBE2E",
  body: "wood", size: 1,
  glass: { front: ["wheel"], back: ["ball"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wheel">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#FF5263"/>
    <path d="M41.71 16.85 A19.1 19.1 0 0 1 41.71 31.15 L32.99 27.63 A9.7 9.7 0 0 0 32.99 20.37 Z" fill="#ffd9dd"/>
    <path d="M31.15 41.71 A19.1 19.1 0 0 1 16.85 41.71 L20.37 32.99 A9.7 9.7 0 0 0 27.63 32.99 Z" fill="#ffd9dd"/>
    <path d="M6.29 31.15 A19.1 19.1 0 0 1 6.29 16.85 L15.01 20.37 A9.7 9.7 0 0 0 15.01 27.63 Z" fill="#ffd9dd"/>
    <path d="M16.85 6.29 A19.1 19.1 0 0 1 31.15 6.29 L27.63 15.01 A9.7 9.7 0 0 0 20.37 15.01 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wheel">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="ko" d="M41.71 16.85 A19.1 19.1 0 0 1 41.71 31.15 L32.99 27.63 A9.7 9.7 0 0 0 32.99 20.37 Z"/>
    <path class="ko" d="M31.15 41.71 A19.1 19.1 0 0 1 16.85 41.71 L20.37 32.99 A9.7 9.7 0 0 0 27.63 32.99 Z"/>
    <path class="ko" d="M6.29 31.15 A19.1 19.1 0 0 1 6.29 16.85 L15.01 20.37 A9.7 9.7 0 0 0 15.01 27.63 Z"/>
    <path class="ko" d="M16.85 6.29 A19.1 19.1 0 0 1 31.15 6.29 L27.63 15.01 A9.7 9.7 0 0 0 20.37 15.01 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z"/>
    <path d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wheel">
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="s lt" d="M41.71 16.85 A19.1 19.1 0 0 1 41.71 31.15 L32.99 27.63 A9.7 9.7 0 0 0 32.99 20.37 Z"/>
    <path class="s lt" d="M31.15 41.71 A19.1 19.1 0 0 1 16.85 41.71 L20.37 32.99 A9.7 9.7 0 0 0 27.63 32.99 Z"/>
    <path class="s lt" d="M6.29 31.15 A19.1 19.1 0 0 1 6.29 16.85 L15.01 20.37 A9.7 9.7 0 0 0 15.01 27.63 Z"/>
    <path class="s lt" d="M16.85 6.29 A19.1 19.1 0 0 1 31.15 6.29 L27.63 15.01 A9.7 9.7 0 0 0 20.37 15.01 Z"/>
    </g>
    <g data-part="ball">
    <path class="s ac" d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4], 1: "M37.35 18.61 A14.4 14.4 0 0 1 37.35 29.39", 2: "M29.39 37.35 A14.4 14.4 0 0 1 18.61 37.35", 3: "M10.65 29.39 A14.4 14.4 0 0 1 10.65 18.61", 4: "M18.61 10.65 A14.4 14.4 0 0 1 29.39 10.65" },
  parts: { all: null, wheel: "all", ball: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1300, sfx: "rattle" },
  ],
};
