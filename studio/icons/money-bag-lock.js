// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "money-bag-lock", label: "Money bag lock", group: "Money states", story: "Bag jingles, lock snaps", color: "#2FC274", accent: "#FFC83D", accent2: "#FFBE2E",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: "M31.7 14 L16.3 14", 2: [12.2, 7.3] },
  parts: { base: null, all: "base", tie: "all", bag: "all", sack: "all", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
