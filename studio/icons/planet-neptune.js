// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-neptune", label: "Planet neptune", group: "Space", story: "Cold winds race round", color: "#3F6BEB",
  body: "water", size: 2.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#3354ba" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#3F6BEB"/>
    <path d="M6.74 18 L24 21 L41.26 18 M6.45 29 L24 32 L41.55 29" fill="none" stroke="#A8C4FF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15.4" cy="25" r="2.4" fill="#A8C4FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path class="ko" d="M6.72 18.11 Q6.48 19.49 7.86 19.73 L23.21 22.4 Q24 22.53 24.79 22.4 L40.14 19.73 Q41.52 19.49 41.28 18.11 L41.24 17.89 Q41 16.51 39.62 16.75 L24.79 19.33 Q24 19.47 23.21 19.33 L8.38 16.75 Q7 16.51 6.76 17.89 Z"/>
    <path class="ko" d="M6.43 29.11 Q6.19 30.49 7.57 30.73 L23.21 33.4 Q24 33.53 24.79 33.4 L40.43 30.73 Q41.81 30.49 41.57 29.11 L41.53 28.89 Q41.3 27.51 39.92 27.75 L24.79 30.33 Q24 30.47 23.21 30.33 L8.08 27.75 Q6.7 27.51 6.47 28.89 Z"/>
    <circle class="ko" cx="15.4" cy="25" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M6.74 18 L24 21 L41.26 18 M6.45 29 L24 32 L41.55 29"/>
    <circle class="dot" cx="15.4" cy="25" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: [75.8, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "ice" },
  ],
};
