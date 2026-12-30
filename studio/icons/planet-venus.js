// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-venus", label: "Planet venus", group: "Space", story: "Clouds swirl", color: "#F0B45A",
  body: "cloth", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#b68a4f" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#F0B45A"/>
    <path d="M7.99 15 L24 17 L40.01 15 M5.8 24 L24 21.6 L42.2 24 M7.99 33 L24 35 L40.01 33" fill="none" stroke="#C9832B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path class="ko" d="M7.97 15.12 Q7.79 16.61 9.28 16.79 L23.21 18.53 Q24 18.63 24.79 18.53 L38.72 16.79 Q40.21 16.61 40.03 15.12 L40 14.88 Q39.81 13.39 38.32 13.58 L24.79 15.27 Q24 15.37 23.21 15.27 L9.68 13.58 Q8.19 13.39 8 14.88 Z"/>
    <path class="ko" d="M5.82 24.12 Q6.01 25.61 7.5 25.41 L23.21 23.34 Q24 23.23 24.79 23.34 L40.5 25.41 Q41.99 25.61 42.18 24.12 L42.22 23.88 Q42.41 22.39 40.92 22.2 L24.79 20.07 Q24 19.97 23.21 20.07 L7.08 22.2 Q5.59 22.39 5.78 23.88 Z"/>
    <path class="ko" d="M7.97 33.12 Q7.79 34.61 9.28 34.79 L23.21 36.53 Q24 36.63 24.79 36.53 L38.72 34.79 Q40.21 34.61 40.03 33.12 L40 32.88 Q39.81 31.39 38.32 31.58 L24.79 33.27 Q24 33.37 23.21 33.27 L9.68 31.58 Q8.19 31.39 8 32.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M7.99 15 L24 17 L40.01 15 M5.8 24 L24 21.6 L42.2 24 M7.99 33 L24 35 L40.01 33"/>
    </g>
    </g>`,
  pen: { 0: [79.4, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "steam" },
  ],
};
