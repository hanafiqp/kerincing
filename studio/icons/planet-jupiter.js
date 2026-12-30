// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-jupiter", label: "Planet jupiter", group: "Space", story: "The giant rolls round", color: "#E3A06A",
  body: "stone", size: 4.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#ac7c5b" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#E3A06A"/>
    <path d="M9.18 13 L24 13 L38.82 13 M6.13 20.4 L24 20.4 L41.87 20.4 M9.18 35 L24 35 L38.82 35" fill="none" stroke="#A8643A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="30" cy="28.4" r="3.8" fill="#A8643A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path class="ko" d="M9.18 13.13 Q9.18 14.73 10.78 14.73 L23.2 14.73 Q24 14.73 24.8 14.73 L37.22 14.73 Q38.82 14.73 38.82 13.13 L38.82 12.87 Q38.82 11.27 37.22 11.27 L24.8 11.27 Q24 11.27 23.2 11.27 L10.78 11.27 Q9.18 11.27 9.18 12.87 Z"/>
    <path class="ko" d="M6.13 20.53 Q6.13 22.13 7.73 22.13 L23.2 22.13 Q24 22.13 24.8 22.13 L40.27 22.13 Q41.87 22.13 41.87 20.53 L41.87 20.27 Q41.87 18.67 40.27 18.67 L24.8 18.67 Q24 18.67 23.2 18.67 L7.73 18.67 Q6.13 18.67 6.13 20.27 Z"/>
    <path class="ko" d="M9.18 35.13 Q9.18 36.73 10.78 36.73 L23.2 36.73 Q24 36.73 24.8 36.73 L37.22 36.73 Q38.82 36.73 38.82 35.13 L38.82 34.87 Q38.82 33.27 37.22 33.27 L24.8 33.27 Q24 33.27 23.2 33.27 L10.78 33.27 Q9.18 33.27 9.18 34.87 Z"/>
    <circle class="ko" cx="30" cy="28.4" r="3.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M9.18 13 L24 13 L38.82 13 M6.13 20.4 L24 20.4 L41.87 20.4 M9.18 35 L24 35 L38.82 35"/>
    <circle class="dot" cx="30" cy="28.4" r="3.23"/>
    </g>
    </g>`,
  pen: { 0: [83.6, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1300, sfx: "thunder" },
  ],
};
