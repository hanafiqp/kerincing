// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "brick-wall", label: "Brick wall", group: "Buildings", story: "Bricks lock together", color: "#D9603C",
  body: "stone", size: 4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V37.6 A3.4 3.4 0 0 1 40.6 41 H7.4 A3.4 3.4 0 0 1 4 37.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z" fill="#a54c39" transform="translate(0 1.6)"/>
    <path d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V37.6 A3.4 3.4 0 0 1 40.6 41 H7.4 A3.4 3.4 0 0 1 4 37.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z" fill="#D9603C"/>
    <path d="M5 19 L43 19 M5 30 L43 30 M17 9.4 L17 18 M31 9.4 L31 18 M24 20 L24 29 M11 20 L11 29 M37 20 L37 29 M17 31 L17 39.6 M31 31 L31 39.6" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V37.6 A3.4 3.4 0 0 1 40.6 41 H7.4 A3.4 3.4 0 0 1 4 37.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    <path d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V37.6 A3.4 3.4 0 0 1 40.6 41 H7.4 A3.4 3.4 0 0 1 4 37.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    <path class="ko" d="M5 19.1 Q5 20.4 6.3 20.4 L41.7 20.4 Q43 20.4 43 19.1 L43 18.9 Q43 17.6 41.7 17.6 L6.3 17.6 Q5 17.6 5 18.9 Z"/>
    <path class="ko" d="M5 30.1 Q5 31.4 6.3 31.4 L41.7 31.4 Q43 31.4 43 30.1 L43 29.9 Q43 28.6 41.7 28.6 L6.3 28.6 Q5 28.6 5 29.9 Z"/>
    <path class="ko" d="M16.9 9.4 Q15.6 9.4 15.6 10.7 L15.6 16.7 Q15.6 18 16.9 18 L17.1 18 Q18.4 18 18.4 16.7 L18.4 10.7 Q18.4 9.4 17.1 9.4 Z"/>
    <path class="ko" d="M30.9 9.4 Q29.6 9.4 29.6 10.7 L29.6 16.7 Q29.6 18 30.9 18 L31.1 18 Q32.4 18 32.4 16.7 L32.4 10.7 Q32.4 9.4 31.1 9.4 Z"/>
    <path class="ko" d="M23.9 20 Q22.6 20 22.6 21.3 L22.6 27.7 Q22.6 29 23.9 29 L24.1 29 Q25.4 29 25.4 27.7 L25.4 21.3 Q25.4 20 24.1 20 Z"/>
    <path class="ko" d="M10.9 20 Q9.6 20 9.6 21.3 L9.6 27.7 Q9.6 29 10.9 29 L11.1 29 Q12.4 29 12.4 27.7 L12.4 21.3 Q12.4 20 11.1 20 Z"/>
    <path class="ko" d="M36.9 20 Q35.6 20 35.6 21.3 L35.6 27.7 Q35.6 29 36.9 29 L37.1 29 Q38.4 29 38.4 27.7 L38.4 21.3 Q38.4 20 37.1 20 Z"/>
    <path class="ko" d="M16.9 31 Q15.6 31 15.6 32.3 L15.6 38.3 Q15.6 39.6 16.9 39.6 L17.1 39.6 Q18.4 39.6 18.4 38.3 L18.4 32.3 Q18.4 31 17.1 31 Z"/>
    <path class="ko" d="M30.9 31 Q29.6 31 29.6 32.3 L29.6 38.3 Q29.6 39.6 30.9 39.6 L31.1 39.6 Q32.4 39.6 32.4 38.3 L32.4 32.3 Q32.4 31 31.1 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V37.6 A3.4 3.4 0 0 1 40.6 41 H7.4 A3.4 3.4 0 0 1 4 37.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    <path d="M5 19 L43 19 M5 30 L43 30 M17 9.4 L17 18 M31 9.4 L31 18 M24 20 L24 29 M11 20 L11 29 M37 20 L37 29 M17 31 L17 39.6 M31 31 L31 39.6"/>
    </g>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "crunch" },
  ],
};
