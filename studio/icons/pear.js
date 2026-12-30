// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pear", label: "Pear", group: "Fruits & vegetables", story: "Tips over", color: "#A7CF3A", accent: "#8A5636",
  body: "food", size: 0.3,
  glass: { front: ["pear"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M26.42 12.55 A1.9 1.9 0 0 1 22.78 11.45 L25.18 3.45 A1.9 1.9 0 0 1 28.82 4.55 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M26.42 12.55 A1.9 1.9 0 0 1 22.78 11.45 L25.18 3.45 A1.9 1.9 0 0 1 28.82 4.55 Z" fill="#8A5636"/>
    </g>
    <g data-part="pear">
    <path class="sh" d="M24 9 C29.6 9 31 14 32 19 C33 23.4 39 25.6 39 33 C39 40 33 44.6 24 44.6 C15 44.6 9 40 9 33 C9 25.6 15 23.4 16 19 C17 14 18.4 9 24 9 Z" fill="#809e37" transform="translate(0 1.6)"/>
    <path d="M24 9 C29.6 9 31 14 32 19 C33 23.4 39 25.6 39 33 C39 40 33 44.6 24 44.6 C15 44.6 9 40 9 33 C9 25.6 15 23.4 16 19 C17 14 18.4 9 24 9 Z" fill="#A7CF3A"/>
    <path d="M18.21 38.89 L17.11 37.79 L16.21 36.5 L15.54 35.08 L15.14 33.56 L15 32 L15.14 30.44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M26.42 12.55 A1.9 1.9 0 0 1 22.78 11.45 L25.18 3.45 A1.9 1.9 0 0 1 28.82 4.55 Z"/>
    <path d="M26.42 12.55 A1.9 1.9 0 0 1 22.78 11.45 L25.18 3.45 A1.9 1.9 0 0 1 28.82 4.55 Z"/>
    </g>
    <g data-part="pear">
    <path class="gap" d="M24 9 C29.6 9 31 14 32 19 C33 23.4 39 25.6 39 33 C39 40 33 44.6 24 44.6 C15 44.6 9 40 9 33 C9 25.6 15 23.4 16 19 C17 14 18.4 9 24 9 Z"/>
    <path d="M24 9 C29.6 9 31 14 32 19 C33 23.4 39 25.6 39 33 C39 40 33 44.6 24 44.6 C15 44.6 9 40 9 33 C9 25.6 15 23.4 16 19 C17 14 18.4 9 24 9 Z"/>
    <path class="ko" d="M18.86 38.25 Q19.36 37.75 18.86 37.24 L18.81 37.19 Q18.35 36.74 17.98 36.21 L17.98 36.21 Q17.61 35.69 17.34 35.1 L17.34 35.1 Q17.07 34.52 16.9 33.9 L16.9 33.9 Q16.74 33.28 16.68 32.64 L16.68 32.64 Q16.63 32 16.68 31.36 L16.69 31.29 Q16.75 30.58 16.04 30.52 L14.37 30.37 Q13.52 30.3 13.45 31.15 L13.44 31.2 Q13.37 32 13.44 32.8 L13.47 33.05 Q13.54 33.85 13.74 34.62 L13.81 34.86 Q14.01 35.63 14.35 36.36 L14.46 36.59 Q14.8 37.31 15.26 37.97 L15.4 38.18 Q15.86 38.83 16.43 39.4 L16.46 39.44 Q17.07 40.04 17.67 39.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M26.42 12.55 A1.9 1.9 0 0 1 22.78 11.45 L25.18 3.45 A1.9 1.9 0 0 1 28.82 4.55 Z"/>
    </g>
    <g data-part="pear">
    <path class="s" d="M24 9 C29.6 9 31 14 32 19 C33 23.4 39 25.6 39 33 C39 40 33 44.6 24 44.6 C15 44.6 9 40 9 33 C9 25.6 15 23.4 16 19 C17 14 18.4 9 24 9 Z"/>
    <path d="M18.21 38.89 L17.11 37.79 L16.21 36.5 L15.54 35.08 L15.14 33.56 L15 32 L15.14 30.44"/>
    </g>
    </g>`,
  pen: { 0: "M24.49 12.38 L27.11 3.62", 1: [11, 7.1] },
  parts: { all: null, stem: "all", pear: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 10, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
