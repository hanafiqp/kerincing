// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "money-bag-arrow-up", label: "Money bag arrow up", group: "Money states", story: "Bag jingles, arrow darts", color: "#2FC274", accent: "#FFC83D", accent2: "#FFBE2E",
  body: "cloth", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="tie">
    <path class="sh" d="M17.6 11 H30.4 A2.6 2.6 0 0 1 33 13.6 V14.4 A2.6 2.6 0 0 1 30.4 17 H17.6 A2.6 2.6 0 0 1 15 14.4 V13.6 A2.6 2.6 0 0 1 17.6 11 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.6 11 H30.4 A2.6 2.6 0 0 1 33 13.6 V14.4 A2.6 2.6 0 0 1 30.4 17 H17.6 A2.6 2.6 0 0 1 15 14.4 V13.6 A2.6 2.6 0 0 1 17.6 11 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M17 3.6 H31 L28 10.6 H20 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17 3.6 H31 L28 10.6 H20 Z" fill="#2FC274"/>
    </g>
    <g data-part="sack">
    <path class="sh" d="M18 18 H30 C38 23 43 30 43 36 C43 41.6 38 44.4 32 44.4 H16 C10 44.4 5 41.6 5 36 C5 30 10 23 18 18 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18 18 H30 C38 23 43 30 43 36 C43 41.6 38 44.4 32 44.4 H16 C10 44.4 5 41.6 5 36 C5 30 10 23 18 18 Z" fill="#2FC274"/>
    <path d="M28.6 26.6 L22 26 L20.4 29.4 L27.6 32.6 L26 36.6 L19.4 36 M24 23.6 L24 39" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z" fill="#fff"/>
    <path d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="tie">
    <path class="gap" d="M17.6 11 H30.4 A2.6 2.6 0 0 1 33 13.6 V14.4 A2.6 2.6 0 0 1 30.4 17 H17.6 A2.6 2.6 0 0 1 15 14.4 V13.6 A2.6 2.6 0 0 1 17.6 11 Z"/>
    <path d="M17.6 11 H30.4 A2.6 2.6 0 0 1 33 13.6 V14.4 A2.6 2.6 0 0 1 30.4 17 H17.6 A2.6 2.6 0 0 1 15 14.4 V13.6 A2.6 2.6 0 0 1 17.6 11 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M17 3.6 H31 L28 10.6 H20 Z"/>
    <path d="M17 3.6 H31 L28 10.6 H20 Z"/>
    </g>
    <g data-part="sack">
    <path class="gap" d="M18 18 H30 C38 23 43 30 43 36 C43 41.6 38 44.4 32 44.4 H16 C10 44.4 5 41.6 5 36 C5 30 10 23 18 18 Z"/>
    <path d="M18 18 H30 C38 23 43 30 43 36 C43 41.6 38 44.4 32 44.4 H16 C10 44.4 5 41.6 5 36 C5 30 10 23 18 18 Z"/>
    <path class="ko" d="M28.61 26.5 Q28.73 25.2 27.43 25.08 L21.94 24.59 Q21.15 24.51 20.81 25.24 L18.86 29.38 Q18.52 30.1 19.25 30.43 L25.06 33.01 Q25.79 33.33 25.5 34.08 L25.38 34.36 Q25.09 35.11 24.29 35.03 L20.82 34.72 Q19.53 34.6 19.41 35.9 L19.39 36.1 Q19.27 37.4 20.57 37.52 L26.12 38.02 Q26.91 38.09 27.21 37.35 L29.11 32.61 Q29.41 31.87 28.67 31.54 L22.89 28.97 Q22.28 28.7 22.57 28.09 L22.57 28.09 Q22.85 27.49 23.52 27.55 L27.18 27.88 Q28.47 28 28.59 26.7 Z"/>
    <path class="ko" d="M23.9 23.6 Q22.6 23.6 22.6 24.9 L22.6 37.7 Q22.6 39 23.9 39 L24.1 39 Q25.4 39 25.4 37.7 L25.4 24.9 Q25.4 23.6 24.1 23.6 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z"/>
    <path class="ko" d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="tie">
    <path class="s a2" d="M17.6 11 H30.4 A2.6 2.6 0 0 1 33 13.6 V14.4 A2.6 2.6 0 0 1 30.4 17 H17.6 A2.6 2.6 0 0 1 15 14.4 V13.6 A2.6 2.6 0 0 1 17.6 11 Z"/>
    </g>
    <g data-part="bag">
    <path class="s a2" d="M17 3.6 H31 L28 10.6 H20 Z"/>
    </g>
    <g data-part="sack">
    <path class="s" d="M18 18 H30 C38 23 43 30 43 36 C43 41.6 38 44.4 32 44.4 H16 C10 44.4 5 41.6 5 36 C5 30 10 23 18 18 Z"/>
    <path d="M28.6 26.6 L22 26 L20.4 29.4 L27.6 32.6 L26 36.6 L19.4 36 M24 23.6 L24 39"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 38.7 L35.6 30.9 M32.1 34.2 L35.6 30.7 L39.1 34.2"/>
    </g>`,
  pen: { 0: "M31.7 14 L16.3 14", 2: [10.4, 7.3] },
  parts: { base: null, all: "base", tie: "all", bag: "all", sack: "all", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
