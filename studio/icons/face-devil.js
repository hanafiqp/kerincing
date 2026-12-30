// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-devil", label: "Face devil", group: "Faces", story: "Horns wiggle", color: "#B06BFF", accent: "#FF4D5E",
  body: "creature", size: 1.2,
  glass: { front: ["head"], back: ["horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="horns">
    <path class="sh" d="M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z" fill="#c13e52" transform="translate(0 1.6)"/>
    <path d="M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z" fill="#FF4D5E"/>
    <path class="sh" d="M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z" fill="#c13e52" transform="translate(0 1.6)"/>
    <path d="M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z" fill="#FF4D5E"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8654c9" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#B06BFF"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="21" r="2.7" fill="#5B3306"/>
    <circle cx="31.6" cy="21" r="2.7" fill="#5B3306"/>
    </g>
    <g data-part="brows">
    <path d="M11.6 15 L19 18 M36.4 15 L29 18" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mouth">
    <path d="M15.84 31.2 L16.7 32.67 L17.82 33.95 L19.16 34.99 L20.68 35.76 L22.31 36.24 L24 36.4 L25.69 36.24 L27.32 35.76 L28.84 34.99 L30.18 33.95 L31.3 32.67 L32.16 31.2" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="horns">
    <path class="gap" d="M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z"/>
    <path d="M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z"/>
    <path class="gap" d="M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z"/>
    <path d="M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="21" r="2.7"/>
    <circle class="ko" cx="31.6" cy="21" r="2.7"/>
    </g>
    <g data-part="brows">
    <path class="ko" d="M11.55 15.13 Q10.91 16.7 12.49 17.34 L16.73 19.06 Q18.31 19.7 18.95 18.13 L19.05 17.87 Q19.69 16.3 18.11 15.66 L13.87 13.94 Q12.29 13.3 11.65 14.87 Z"/>
    <path class="ko" d="M36.35 14.87 Q35.71 13.3 34.13 13.94 L29.89 15.66 Q28.31 16.3 28.95 17.87 L29.05 18.13 Q29.69 19.7 31.27 19.06 L35.51 17.34 Q37.09 16.7 36.45 15.13 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M15.07 31.66 Q14.26 32.13 14.73 32.94 L14.8 33.06 Q15.21 33.75 15.74 34.35 L16.03 34.69 Q16.56 35.29 17.19 35.78 L17.54 36.05 Q18.17 36.55 18.89 36.91 L19.28 37.11 Q20 37.48 20.76 37.7 L21.19 37.83 Q21.96 38.05 22.76 38.13 L23.2 38.17 Q24 38.24 24.8 38.17 L25.24 38.13 Q26.04 38.05 26.81 37.83 L27.24 37.7 Q28 37.48 28.72 37.11 L29.11 36.91 Q29.83 36.55 30.46 36.05 L30.81 35.78 Q31.44 35.29 31.97 34.69 L32.26 34.35 Q32.79 33.75 33.2 33.06 L33.27 32.94 Q33.74 32.13 32.93 31.66 L31.23 30.66 Q30.57 30.27 30.19 30.93 L30.14 31.01 Q29.8 31.59 29.36 32.1 L29.36 32.1 Q28.91 32.6 28.38 33.02 L28.38 33.02 Q27.84 33.44 27.24 33.74 L27.24 33.74 Q26.64 34.05 25.99 34.24 L25.99 34.24 Q25.34 34.43 24.67 34.49 L24.67 34.49 Q24 34.56 23.33 34.49 L23.33 34.49 Q22.66 34.43 22.01 34.24 L22.01 34.24 Q21.36 34.05 20.76 33.74 L20.76 33.74 Q20.16 33.44 19.62 33.02 L19.62 33.02 Q19.09 32.6 18.64 32.1 L18.64 32.1 Q18.2 31.59 17.86 31.01 L17.81 30.93 Q17.43 30.27 16.77 30.66 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="horns">
    <path class="s ac" d="M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z"/>
    <path class="s ac" d="M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="21" r="2.29"/>
    <circle class="dot" cx="31.6" cy="21" r="2.29"/>
    </g>
    <g data-part="brows">
    <path d="M11.6 15 L19 18 M36.4 15 L29 18"/>
    </g>
    <g data-part="mouth">
    <path d="M15.84 31.2 L16.7 32.67 L17.82 33.95 L19.16 34.99 L20.68 35.76 L22.31 36.24 L24 36.4 L25.69 36.24 L27.32 35.76 L28.84 34.99 L30.18 33.95 L31.3 32.67 L32.16 31.2"/>
    </g>
    </g>`,
  pen: { 2: [62.6, 7.4] },
  parts: { all: null, horns: "all", head: "all", eyes: "all", brows: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "fire" },
  ],
};
