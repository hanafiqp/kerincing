// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-keys", label: "Arrow keys", group: "UI parts", story: "Four ways to go", color: "#7C8DB5", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["rest"], back: ["up"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="up">
    <path class="sh" d="M20.6 4 H27.4 A4 4 0 0 1 31.4 8 V18 A4 4 0 0 1 27.4 22 H20.6 A4 4 0 0 1 16.6 18 V8 A4 4 0 0 1 20.6 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M20.6 4 H27.4 A4 4 0 0 1 31.4 8 V18 A4 4 0 0 1 27.4 22 H20.6 A4 4 0 0 1 16.6 18 V8 A4 4 0 0 1 20.6 4 Z" fill="#4A90FF"/>
    <path d="M20.4 14.6 L24 11 L27.6 14.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="rest">
    <path class="sh" d="M5.8 25 H11.4 A4 4 0 0 1 15.4 29 V39 A4 4 0 0 1 11.4 43 H5.8 A4 4 0 0 1 1.8 39 V29 A4 4 0 0 1 5.8 25 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5.8 25 H11.4 A4 4 0 0 1 15.4 29 V39 A4 4 0 0 1 11.4 43 H5.8 A4 4 0 0 1 1.8 39 V29 A4 4 0 0 1 5.8 25 Z" fill="#7C8DB5"/>
    <path class="sh" d="M21 25 H27 A4 4 0 0 1 31 29 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V29 A4 4 0 0 1 21 25 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21 25 H27 A4 4 0 0 1 31 29 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V29 A4 4 0 0 1 21 25 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36.6 25 H42.2 A4 4 0 0 1 46.2 29 V39 A4 4 0 0 1 42.2 43 H36.6 A4 4 0 0 1 32.6 39 V29 A4 4 0 0 1 36.6 25 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36.6 25 H42.2 A4 4 0 0 1 46.2 29 V39 A4 4 0 0 1 42.2 43 H36.6 A4 4 0 0 1 32.6 39 V29 A4 4 0 0 1 36.6 25 Z" fill="#7C8DB5"/>
    <path d="M10.4 30.4 L7 34 L10.4 37.6 M20.4 32.4 L24 36 L27.6 32.4 M37.6 30.4 L41 34 L37.6 37.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="up">
    <path class="gap" d="M20.6 4 H27.4 A4 4 0 0 1 31.4 8 V18 A4 4 0 0 1 27.4 22 H20.6 A4 4 0 0 1 16.6 18 V8 A4 4 0 0 1 20.6 4 Z"/>
    <path d="M20.6 4 H27.4 A4 4 0 0 1 31.4 8 V18 A4 4 0 0 1 27.4 22 H20.6 A4 4 0 0 1 16.6 18 V8 A4 4 0 0 1 20.6 4 Z"/>
    <path class="ko" d="M20.49 14.69 Q21.62 15.82 22.75 14.69 L23.43 14.01 Q24 13.44 24.57 14.01 L25.25 14.69 Q26.38 15.82 27.51 14.69 L27.69 14.51 Q28.82 13.38 27.69 12.25 L24.57 9.12 Q24 8.56 23.43 9.12 L20.31 12.25 Q19.18 13.38 20.31 14.51 Z"/>
    </g>
    <g data-part="rest">
    <path class="gap" d="M5.8 25 H11.4 A4 4 0 0 1 15.4 29 V39 A4 4 0 0 1 11.4 43 H5.8 A4 4 0 0 1 1.8 39 V29 A4 4 0 0 1 5.8 25 Z"/>
    <path d="M5.8 25 H11.4 A4 4 0 0 1 15.4 29 V39 A4 4 0 0 1 11.4 43 H5.8 A4 4 0 0 1 1.8 39 V29 A4 4 0 0 1 5.8 25 Z"/>
    <path class="gap" d="M21 25 H27 A4 4 0 0 1 31 29 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V29 A4 4 0 0 1 21 25 Z"/>
    <path d="M21 25 H27 A4 4 0 0 1 31 29 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V29 A4 4 0 0 1 21 25 Z"/>
    <path class="gap" d="M36.6 25 H42.2 A4 4 0 0 1 46.2 29 V39 A4 4 0 0 1 42.2 43 H36.6 A4 4 0 0 1 32.6 39 V29 A4 4 0 0 1 36.6 25 Z"/>
    <path d="M36.6 25 H42.2 A4 4 0 0 1 46.2 29 V39 A4 4 0 0 1 42.2 43 H36.6 A4 4 0 0 1 32.6 39 V29 A4 4 0 0 1 36.6 25 Z"/>
    <path class="ko" d="M10.31 30.31 Q9.14 29.21 8.05 30.38 L5.17 33.42 Q4.62 34 5.17 34.58 L8.05 37.62 Q9.14 38.79 10.31 37.69 L10.49 37.51 Q11.66 36.41 10.56 35.25 L9.93 34.58 Q9.38 34 9.93 33.42 L10.56 32.75 Q11.66 31.59 10.49 30.49 Z"/>
    <path class="ko" d="M20.31 32.49 Q19.18 33.62 20.31 34.75 L23.43 37.88 Q24 38.44 24.57 37.88 L27.69 34.75 Q28.82 33.62 27.69 32.49 L27.51 32.31 Q26.38 31.18 25.25 32.31 L24.57 32.99 Q24 33.56 23.43 32.99 L22.75 32.31 Q21.62 31.18 20.49 32.31 Z"/>
    <path class="ko" d="M37.51 30.49 Q36.34 31.59 37.44 32.75 L38.07 33.42 Q38.62 34 38.07 34.58 L37.44 35.25 Q36.34 36.41 37.51 37.51 L37.69 37.69 Q38.86 38.79 39.95 37.62 L42.83 34.58 Q43.38 34 42.83 33.42 L39.95 30.38 Q38.86 29.21 37.69 30.31 Z"/>
    </g>`,
  line: `
    <g data-part="up">
    <path class="s ac" d="M20.6 4 H27.4 A4 4 0 0 1 31.4 8 V18 A4 4 0 0 1 27.4 22 H20.6 A4 4 0 0 1 16.6 18 V8 A4 4 0 0 1 20.6 4 Z"/>
    <path d="M20.4 14.6 L24 11 L27.6 14.6"/>
    </g>
    <g data-part="rest">
    <path class="s" d="M5.8 25 H11.4 A4 4 0 0 1 15.4 29 V39 A4 4 0 0 1 11.4 43 H5.8 A4 4 0 0 1 1.8 39 V29 A4 4 0 0 1 5.8 25 Z"/>
    <path class="s" d="M21 25 H27 A4 4 0 0 1 31 29 V39 A4 4 0 0 1 27 43 H21 A4 4 0 0 1 17 39 V29 A4 4 0 0 1 21 25 Z"/>
    <path class="s" d="M36.6 25 H42.2 A4 4 0 0 1 46.2 29 V39 A4 4 0 0 1 42.2 43 H36.6 A4 4 0 0 1 32.6 39 V29 A4 4 0 0 1 36.6 25 Z"/>
    <path d="M10.4 30.4 L7 34 L10.4 37.6 M20.4 32.4 L24 36 L27.6 32.4 M37.6 30.4 L41 34 L37.6 37.6"/>
    </g>`,
  pen: { 0: [9.2, 6.2], 3: [28.4, 6.2] },
  parts: { up: null, rest: null },
  motion: [
    { verb: "slide", part: "up", by: [0, 2], hold: 50, sfx: "key" },
    { verb: "slide", part: "rest", by: [0, 2], hold: 50, sfx: "none", delay: 130 },
  ],
};
