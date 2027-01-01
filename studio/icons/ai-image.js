// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ai-image", label: "AI image", group: "AI & data", story: "Paints what you typed", color: "#4A90FF", accent: "#FFBE2E",
  body: "ui", size: 0.3,
  glass: { front: ["photo"], back: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="photo">
    <path class="sh" d="M9 9 H22 C22 16 27 20 34 20 V24 H40 V39 A5 5 0 0 1 35 44 H9 A5 5 0 0 1 4 39 V14 A5 5 0 0 1 9 9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 9 H22 C22 16 27 20 34 20 V24 H40 V39 A5 5 0 0 1 35 44 H9 A5 5 0 0 1 4 39 V14 A5 5 0 0 1 9 9 Z" fill="#4A90FF"/>
    <path d="M8.6 37 L16 28 L22 34 L26.4 30 L35 38" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M36 2.6 C37.4 9 39 10.6 45.4 12 C39 13.4 37.4 15 36 21.4 C34.6 15 33 13.4 26.6 12 C33 10.6 34.6 9 36 2.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36 2.6 C37.4 9 39 10.6 45.4 12 C39 13.4 37.4 15 36 21.4 C34.6 15 33 13.4 26.6 12 C33 10.6 34.6 9 36 2.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="photo">
    <path class="gap" d="M9 9 H22 C22 16 27 20 34 20 V24 H40 V39 A5 5 0 0 1 35 44 H9 A5 5 0 0 1 4 39 V14 A5 5 0 0 1 9 9 Z"/>
    <path d="M9 9 H22 C22 16 27 20 34 20 V24 H40 V39 A5 5 0 0 1 35 44 H9 A5 5 0 0 1 4 39 V14 A5 5 0 0 1 9 9 Z"/>
    <path class="ko" d="M8.7 37.08 Q9.93 38.1 10.95 36.86 L15.62 31.19 Q16.13 30.57 16.69 31.13 L21.38 35.82 Q21.94 36.39 22.54 35.85 L25.79 32.89 Q26.39 32.35 26.97 32.89 L32.65 38.18 Q33.82 39.27 34.91 38.09 L35.09 37.91 Q36.18 36.73 35.01 35.65 L27 28.2 Q26.41 27.65 25.82 28.19 L22.65 31.07 Q22.06 31.61 21.49 31.05 L16.44 26 Q15.87 25.43 15.37 26.05 L8.28 34.67 Q7.27 35.9 8.5 36.92 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M36 2.6 C37.4 9 39 10.6 45.4 12 C39 13.4 37.4 15 36 21.4 C34.6 15 33 13.4 26.6 12 C33 10.6 34.6 9 36 2.6 Z"/>
    <path d="M36 2.6 C37.4 9 39 10.6 45.4 12 C39 13.4 37.4 15 36 21.4 C34.6 15 33 13.4 26.6 12 C33 10.6 34.6 9 36 2.6 Z"/>
    </g>`,
  line: `
    <g data-part="photo">
    <path class="s" d="M9 9 H22 C22 16 27 20 34 20 V24 H40 V39 A5 5 0 0 1 35 44 H9 A5 5 0 0 1 4 39 V14 A5 5 0 0 1 9 9 Z"/>
    <path d="M8.6 37 L16 28 L22 34 L26.4 30 L35 38"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M36 2.6 C37.4 9 39 10.6 45.4 12 C39 13.4 37.4 15 36 21.4 C34.6 15 33 13.4 26.6 12 C33 10.6 34.6 9 36 2.6 Z"/>
    </g>`,
  pen: { 0: [44, 7.4] },
  parts: { photo: null, spark: null },
  motion: [
    { verb: "pop", part: "spark", scale: 1.24, sfx: "sparkle" },
  ],
};
