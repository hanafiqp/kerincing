// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "necklace", label: "Necklace", group: "Jewelry & extras", story: "Hangs just right", color: "#FFBE2E", accent: "#4A90FF",
  body: "metal", size: 0.1,
  glass: { front: ["gem"], back: ["chain"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="chain">
    <path class="sh" d="M6.8 4.01 Q5 4.11 5.1 5.91 L5.53 13.66 Q6.06 23.21 14.4 27.89 L15.28 28.39 Q24 33.29 32.72 28.39 L33.6 27.89 Q41.94 23.21 42.47 13.66 L42.9 5.91 Q43 4.11 41.2 4.01 L40.8 3.99 Q39 3.89 38.9 5.69 L38.51 12.74 Q38.06 20.79 31.03 24.75 L31.03 24.75 Q24 28.71 16.97 24.75 L16.97 24.75 Q9.94 20.79 9.49 12.74 L9.1 5.69 Q9 3.89 7.2 3.99 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.8 4.01 Q5 4.11 5.1 5.91 L5.53 13.66 Q6.06 23.21 14.4 27.89 L15.28 28.39 Q24 33.29 32.72 28.39 L33.6 27.89 Q41.94 23.21 42.47 13.66 L42.9 5.91 Q43 4.11 41.2 4.01 L40.8 3.99 Q39 3.89 38.9 5.69 L38.51 12.74 Q38.06 20.79 31.03 24.75 L31.03 24.75 Q24 28.71 16.97 24.75 L16.97 24.75 Q9.94 20.79 9.49 12.74 L9.1 5.69 Q9 3.89 7.2 3.99 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="gem">
    <path class="sh" d="M24 26 L33 34 L24 45.4 L15 34 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 26 L33 34 L24 45.4 L15 34 Z" fill="#4A90FF"/>
    <path d="M16 34 L32 34" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="chain">
    <path class="gap" d="M6.8 4.01 Q5 4.11 5.1 5.91 L5.53 13.66 Q6.06 23.21 14.4 27.89 L15.28 28.39 Q24 33.29 32.72 28.39 L33.6 27.89 Q41.94 23.21 42.47 13.66 L42.9 5.91 Q43 4.11 41.2 4.01 L40.8 3.99 Q39 3.89 38.9 5.69 L38.51 12.74 Q38.06 20.79 31.03 24.75 L31.03 24.75 Q24 28.71 16.97 24.75 L16.97 24.75 Q9.94 20.79 9.49 12.74 L9.1 5.69 Q9 3.89 7.2 3.99 Z"/>
    <path d="M6.8 4.01 Q5 4.11 5.1 5.91 L5.53 13.66 Q6.06 23.21 14.4 27.89 L15.28 28.39 Q24 33.29 32.72 28.39 L33.6 27.89 Q41.94 23.21 42.47 13.66 L42.9 5.91 Q43 4.11 41.2 4.01 L40.8 3.99 Q39 3.89 38.9 5.69 L38.51 12.74 Q38.06 20.79 31.03 24.75 L31.03 24.75 Q24 28.71 16.97 24.75 L16.97 24.75 Q9.94 20.79 9.49 12.74 L9.1 5.69 Q9 3.89 7.2 3.99 Z"/>
    </g>
    <g data-part="gem">
    <path class="gap" d="M24 26 L33 34 L24 45.4 L15 34 Z"/>
    <path d="M24 26 L33 34 L24 45.4 L15 34 Z"/>
    <path class="ko" d="M16 34.1 Q16 35.3 17.2 35.3 L30.8 35.3 Q32 35.3 32 34.1 L32 33.9 Q32 32.7 30.8 32.7 L17.2 32.7 Q16 32.7 16 33.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="chain">
    <path class="s" d="M6.8 4.01 Q5 4.11 5.1 5.91 L5.53 13.66 Q6.06 23.21 14.4 27.89 L15.28 28.39 Q24 33.29 32.72 28.39 L33.6 27.89 Q41.94 23.21 42.47 13.66 L42.9 5.91 Q43 4.11 41.2 4.01 L40.8 3.99 Q39 3.89 38.9 5.69 L38.51 12.74 Q38.06 20.79 31.03 24.75 L31.03 24.75 Q24 28.71 16.97 24.75 L16.97 24.75 Q9.94 20.79 9.49 12.74 L9.1 5.69 Q9 3.89 7.2 3.99 Z"/>
    </g>
    <g data-part="gem">
    <path class="s ac" d="M24 26 L33 34 L24 45.4 L15 34 Z"/>
    <path d="M16 34 L32 34"/>
    </g>
    </g>`,
  pen: { 0: "M7 4 L7.5 13 Q8 22 15.86 26.42 L16 26.5 Q24 31 32 26.5 L32.14 26.42 Q40 22 40.5 13 L41 4", 1: [18.2, 6.2] },
  parts: { all: null, chain: "all", gem: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 7, cycles: 2, tone: "none", sfx: "clink" },
  ],
};
