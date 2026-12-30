// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eagle", label: "Eagle", group: "Wild animals", story: "Screams over the peaks", color: "#8A5A3A", accent: "#FFBE2E",
  body: "creature", size: 1.4,
  glass: { front: ["body"], back: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M7 27 C5 13 15 4 26 5 C28 9 28 12 26 16 L33 20 C30 27 34 34 42 44.4 H6 C9 38 8 33 7 27 Z" fill="#6a4837" transform="translate(0 1.6)"/>
    <path d="M7 27 C5 13 15 4 26 5 C28 9 28 12 26 16 L33 20 C30 27 34 34 42 44.4 H6 C9 38 8 33 7 27 Z" fill="#8A5A3A"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M26 11 C36 9.6 43.6 13.4 43 21.6 C42.6 24.6 40 26 38 24 C36.6 21.4 32 21 25 20.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26 11 C36 9.6 43.6 13.4 43 21.6 C42.6 24.6 40 26 38 24 C36.6 21.4 32 21 25 20.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="eye">
    <circle cx="20.6" cy="14.4" r="2.3" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M7 27 C5 13 15 4 26 5 C28 9 28 12 26 16 L33 20 C30 27 34 34 42 44.4 H6 C9 38 8 33 7 27 Z"/>
    <path d="M7 27 C5 13 15 4 26 5 C28 9 28 12 26 16 L33 20 C30 27 34 34 42 44.4 H6 C9 38 8 33 7 27 Z"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M26 11 C36 9.6 43.6 13.4 43 21.6 C42.6 24.6 40 26 38 24 C36.6 21.4 32 21 25 20.6 Z"/>
    <path d="M26 11 C36 9.6 43.6 13.4 43 21.6 C42.6 24.6 40 26 38 24 C36.6 21.4 32 21 25 20.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="ko" cx="20.6" cy="14.4" r="2.3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M7 27 C5 13 15 4 26 5 C28 9 28 12 26 16 L33 20 C30 27 34 34 42 44.4 H6 C9 38 8 33 7 27 Z"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M26 11 C36 9.6 43.6 13.4 43 21.6 C42.6 24.6 40 26 38 24 C36.6 21.4 32 21 25 20.6 Z"/>
    </g>
    <g data-part="eye">
    <circle class="dot" cx="20.6" cy="14.4" r="1.95"/>
    </g>
    </g>`,
  pen: { 0: [57.2, 7.4], 1: "M26.78 15.67 L33.02 16.27 Q34.06 16.37 35.05 16.75 Q36.03 17.13 36.8 17.85 L41.66 22.43" },
  parts: { all: null, body: "all", beak: "all", eye: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [20, 44], amp: 8, cycles: 2, tone: "none", sfx: "whistle" },
  ],
};
