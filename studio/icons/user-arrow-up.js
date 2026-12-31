// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-arrow-up", label: "User arrow up", group: "User roles", story: "Head turns, arrow darts", color: "#12B5CB", accent: "#2FC274",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#2FC274"/>
    <path d="M36.4 38.7 Q37.85 38.7 37.85 37.25 L37.85 32.35 Q37.85 30.9 36.4 30.9 L36.4 30.9 Q34.95 30.9 34.95 32.35 L34.95 37.25 Q34.95 38.7 36.4 38.7 Z" fill="#fff"/>
    <path d="M32.9 34.2 Q33.93 35.23 34.95 34.2 L35.83 33.32 Q36.4 32.75 36.97 33.32 L37.85 34.2 Q38.87 35.23 39.9 34.2 L39.9 34.2 Q40.93 33.17 39.9 32.15 L36.97 29.22 Q36.4 28.65 35.83 29.22 L32.9 32.15 Q31.87 33.17 32.9 34.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path class="ko" d="M36.4 38.7 Q37.85 38.7 37.85 37.25 L37.85 32.35 Q37.85 30.9 36.4 30.9 L36.4 30.9 Q34.95 30.9 34.95 32.35 L34.95 37.25 Q34.95 38.7 36.4 38.7 Z"/>
    <path class="ko" d="M32.9 34.2 Q33.93 35.23 34.95 34.2 L35.83 33.32 Q36.4 32.75 36.97 33.32 L37.85 34.2 Q38.87 35.23 39.9 34.2 L39.9 34.2 Q40.93 33.17 39.9 32.15 L36.97 29.22 Q36.4 28.65 35.83 29.22 L32.9 32.15 Q31.87 33.17 32.9 34.2 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.4" cy="34.6" r="8.7"/>
    <path d="M36.4 38.7 L36.4 30.9 M32.9 34.2 L36.4 30.7 L39.9 34.2"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
