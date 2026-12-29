// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-cool", label: "Face cool", group: "Faces", story: "Drops the shades and nods", color: "#FFC533", accent: "#4B5BD6",
  body: "creature", size: 1,
  glass: { front: ["head"], back: ["shades"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M16.75 30.78 L17.51 32.08 L18.51 33.22 L19.7 34.15 L21.05 34.83 L22.5 35.26 L24 35.4 L25.5 35.26 L26.95 34.83 L28.3 34.15 L29.49 33.22 L30.49 32.08 L31.25 30.78" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="shades">
    <path class="sh" d="M11.6 13.4 H17.4 A5 5 0 0 1 22.4 18.4 V19.8 A5 5 0 0 1 17.4 24.8 H11.6 A5 5 0 0 1 6.6 19.8 V18.4 A5 5 0 0 1 11.6 13.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M11.6 13.4 H17.4 A5 5 0 0 1 22.4 18.4 V19.8 A5 5 0 0 1 17.4 24.8 H11.6 A5 5 0 0 1 6.6 19.8 V18.4 A5 5 0 0 1 11.6 13.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M30.6 13.4 H36.4 A5 5 0 0 1 41.4 18.4 V19.8 A5 5 0 0 1 36.4 24.8 H30.6 A5 5 0 0 1 25.6 19.8 V18.4 A5 5 0 0 1 30.6 13.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M30.6 13.4 H36.4 A5 5 0 0 1 41.4 18.4 V19.8 A5 5 0 0 1 36.4 24.8 H30.6 A5 5 0 0 1 25.6 19.8 V18.4 A5 5 0 0 1 30.6 13.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M20 14.4 H28 A2 2 0 0 1 30 16.4 V16.4 A2 2 0 0 1 28 18.4 H20 A2 2 0 0 1 18 16.4 V16.4 A2 2 0 0 1 20 14.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M20 14.4 H28 A2 2 0 0 1 30 16.4 V16.4 A2 2 0 0 1 28 18.4 H20 A2 2 0 0 1 18 16.4 V16.4 A2 2 0 0 1 20 14.4 Z" fill="#4B5BD6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="ko" d="M15.89 31.28 Q15.17 31.71 15.59 32.44 L15.61 32.47 Q16.02 33.16 16.55 33.76 L16.72 33.96 Q17.24 34.56 17.88 35.05 L18.08 35.21 Q18.71 35.7 19.42 36.07 L19.65 36.18 Q20.37 36.55 21.13 36.77 L21.38 36.84 Q22.15 37.07 22.95 37.14 L23.2 37.17 Q24 37.24 24.8 37.17 L25.05 37.14 Q25.85 37.07 26.62 36.84 L26.87 36.77 Q27.63 36.55 28.35 36.18 L28.58 36.07 Q29.29 35.7 29.92 35.21 L30.12 35.05 Q30.76 34.56 31.28 33.96 L31.45 33.76 Q31.98 33.16 32.39 32.47 L32.41 32.44 Q32.83 31.71 32.11 31.28 L30.24 30.19 Q29.67 29.85 29.33 30.43 L29.28 30.5 Q28.99 31 28.61 31.44 L28.61 31.44 Q28.22 31.88 27.77 32.23 L27.77 32.23 Q27.31 32.59 26.79 32.86 L26.79 32.86 Q26.27 33.12 25.71 33.28 L25.71 33.28 Q25.16 33.45 24.58 33.5 L24.58 33.5 Q24 33.56 23.42 33.5 L23.42 33.5 Q22.84 33.45 22.29 33.28 L22.29 33.28 Q21.73 33.12 21.21 32.86 L21.21 32.86 Q20.69 32.59 20.23 32.23 L20.23 32.23 Q19.78 31.88 19.39 31.44 L19.39 31.44 Q19.01 31 18.72 30.5 L18.67 30.43 Q18.33 29.85 17.76 30.19 Z"/>
    </g>
    <g data-part="shades">
    <path class="gap" d="M11.6 13.4 H17.4 A5 5 0 0 1 22.4 18.4 V19.8 A5 5 0 0 1 17.4 24.8 H11.6 A5 5 0 0 1 6.6 19.8 V18.4 A5 5 0 0 1 11.6 13.4 Z"/>
    <path d="M11.6 13.4 H17.4 A5 5 0 0 1 22.4 18.4 V19.8 A5 5 0 0 1 17.4 24.8 H11.6 A5 5 0 0 1 6.6 19.8 V18.4 A5 5 0 0 1 11.6 13.4 Z"/>
    <path class="gap" d="M30.6 13.4 H36.4 A5 5 0 0 1 41.4 18.4 V19.8 A5 5 0 0 1 36.4 24.8 H30.6 A5 5 0 0 1 25.6 19.8 V18.4 A5 5 0 0 1 30.6 13.4 Z"/>
    <path d="M30.6 13.4 H36.4 A5 5 0 0 1 41.4 18.4 V19.8 A5 5 0 0 1 36.4 24.8 H30.6 A5 5 0 0 1 25.6 19.8 V18.4 A5 5 0 0 1 30.6 13.4 Z"/>
    <path class="gap" d="M20 14.4 H28 A2 2 0 0 1 30 16.4 V16.4 A2 2 0 0 1 28 18.4 H20 A2 2 0 0 1 18 16.4 V16.4 A2 2 0 0 1 20 14.4 Z"/>
    <path d="M20 14.4 H28 A2 2 0 0 1 30 16.4 V16.4 A2 2 0 0 1 28 18.4 H20 A2 2 0 0 1 18 16.4 V16.4 A2 2 0 0 1 20 14.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M16.75 30.78 L17.51 32.08 L18.51 33.22 L19.7 34.15 L21.05 34.83 L22.5 35.26 L24 35.4 L25.5 35.26 L26.95 34.83 L28.3 34.15 L29.49 33.22 L30.49 32.08 L31.25 30.78"/>
    </g>
    <g data-part="shades">
    <path class="s ac" d="M11.6 13.4 H17.4 A5 5 0 0 1 22.4 18.4 V19.8 A5 5 0 0 1 17.4 24.8 H11.6 A5 5 0 0 1 6.6 19.8 V18.4 A5 5 0 0 1 11.6 13.4 Z"/>
    <path class="s ac" d="M30.6 13.4 H36.4 A5 5 0 0 1 41.4 18.4 V19.8 A5 5 0 0 1 36.4 24.8 H30.6 A5 5 0 0 1 25.6 19.8 V18.4 A5 5 0 0 1 30.6 13.4 Z"/>
    <path class="s ac" d="M20 14.4 H28 A2 2 0 0 1 30 16.4 V16.4 A2 2 0 0 1 28 18.4 H20 A2 2 0 0 1 18 16.4 V16.4 A2 2 0 0 1 20 14.4 Z"/>
    </g>
    </g>`,
  parts: { all: null, head: "all", eyes: "all", mouth: "all", shades: "all" },
  motion: [
    { verb: "slide", part: "shades", by: [0, 3], hold: 260, sfx: "click" },
    { verb: "ring", part: "all", pivot: [24, 42], amp: 6, cycles: 2, tone: "none", sfx: "music", delay: 80 },
  ],
};
