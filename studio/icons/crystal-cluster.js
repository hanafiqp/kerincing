// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crystal-cluster", label: "Crystal cluster", group: "Lab & physics", story: "Grew in the dark", color: "#8B5CF6", accent: "#FF5C93",
  body: "glass", size: 0.4,
  glass: { front: ["tall"], back: ["side"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="side">
    <path class="sh" d="M11.04 19.28 Q12 18 12.96 19.28 L17.04 24.72 Q18 26 18 27.6 L18 41.4 Q18 43 16.4 43 L7.6 43 Q6 43 6 41.4 L6 27.6 Q6 26 6.96 24.72 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M11.04 19.28 Q12 18 12.96 19.28 L17.04 24.72 Q18 26 18 27.6 L18 41.4 Q18 43 16.4 43 L7.6 43 Q6 43 6 41.4 L6 27.6 Q6 26 6.96 24.72 Z" fill="#FF5C93"/>
    <path class="sh" d="M35.96 23.21 Q37 22 38.04 23.21 L41.96 27.79 Q43 29 43 30.6 L43 41.4 Q43 43 41.4 43 L32.6 43 Q31 43 31 41.4 L31 30.6 Q31 29 32.04 27.79 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M35.96 23.21 Q37 22 38.04 23.21 L41.96 27.79 Q43 29 43 30.6 L43 41.4 Q43 43 41.4 43 L32.6 43 Q31 43 31 41.4 L31 30.6 Q31 29 32.04 27.79 Z" fill="#FF5C93"/>
    </g>
    <g data-part="tall">
    <path class="sh" d="M22.86 4.39 Q24 3 25.14 4.39 L31.86 12.61 Q33 14 33 15.8 L33 42.2 Q33 44 31.2 44 L16.8 44 Q15 44 15 42.2 L15 15.8 Q15 14 16.14 12.61 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22.86 4.39 Q24 3 25.14 4.39 L31.86 12.61 Q33 14 33 15.8 L33 42.2 Q33 44 31.2 44 L16.8 44 Q15 44 15 42.2 L15 15.8 Q15 14 16.14 12.61 Z" fill="#8B5CF6"/>
    <path d="M24 16 L24 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="side">
    <path class="gap" d="M11.04 19.28 Q12 18 12.96 19.28 L17.04 24.72 Q18 26 18 27.6 L18 41.4 Q18 43 16.4 43 L7.6 43 Q6 43 6 41.4 L6 27.6 Q6 26 6.96 24.72 Z"/>
    <path d="M11.04 19.28 Q12 18 12.96 19.28 L17.04 24.72 Q18 26 18 27.6 L18 41.4 Q18 43 16.4 43 L7.6 43 Q6 43 6 41.4 L6 27.6 Q6 26 6.96 24.72 Z"/>
    <path class="gap" d="M35.96 23.21 Q37 22 38.04 23.21 L41.96 27.79 Q43 29 43 30.6 L43 41.4 Q43 43 41.4 43 L32.6 43 Q31 43 31 41.4 L31 30.6 Q31 29 32.04 27.79 Z"/>
    <path d="M35.96 23.21 Q37 22 38.04 23.21 L41.96 27.79 Q43 29 43 30.6 L43 41.4 Q43 43 41.4 43 L32.6 43 Q31 43 31 41.4 L31 30.6 Q31 29 32.04 27.79 Z"/>
    </g>
    <g data-part="tall">
    <path class="gap" d="M22.86 4.39 Q24 3 25.14 4.39 L31.86 12.61 Q33 14 33 15.8 L33 42.2 Q33 44 31.2 44 L16.8 44 Q15 44 15 42.2 L15 15.8 Q15 14 16.14 12.61 Z"/>
    <path d="M22.86 4.39 Q24 3 25.14 4.39 L31.86 12.61 Q33 14 33 15.8 L33 42.2 Q33 44 31.2 44 L16.8 44 Q15 44 15 42.2 L15 15.8 Q15 14 16.14 12.61 Z"/>
    <path class="ko" d="M23.9 16 Q22.6 16 22.6 17.3 L22.6 36.7 Q22.6 38 23.9 38 L24.1 38 Q25.4 38 25.4 36.7 L25.4 17.3 Q25.4 16 24.1 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="side">
    <path class="s ac" d="M11.04 19.28 Q12 18 12.96 19.28 L17.04 24.72 Q18 26 18 27.6 L18 41.4 Q18 43 16.4 43 L7.6 43 Q6 43 6 41.4 L6 27.6 Q6 26 6.96 24.72 Z"/>
    <path class="s ac" d="M35.96 23.21 Q37 22 38.04 23.21 L41.96 27.79 Q43 29 43 30.6 L43 41.4 Q43 43 41.4 43 L32.6 43 Q31 43 31 41.4 L31 30.6 Q31 29 32.04 27.79 Z"/>
    </g>
    <g data-part="tall">
    <path class="s" d="M22.86 4.39 Q24 3 25.14 4.39 L31.86 12.61 Q33 14 33 15.8 L33 42.2 Q33 44 31.2 44 L16.8 44 Q15 44 15 42.2 L15 15.8 Q15 14 16.14 12.61 Z"/>
    <path d="M24 16 L24 38"/>
    </g>
    </g>`,
  pen: { 0: [56, 6.2], 2: [9.2, 7.2] },
  parts: { all: null, side: "all", tall: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.08, sfx: "sparkle", origin: "50% 100%" },
  ],
};
