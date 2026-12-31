// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-clock", label: "Star clock", group: "Goals & flags", story: "Star twinkles, hands tick", color: "#FFB931", accent: "#B98CFF",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.8 35 A9 9 0 1 0 44.8 35 A9 9 0 1 0 26.8 35 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.8 35 A9 9 0 1 0 44.8 35 A9 9 0 1 0 26.8 35 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.9 35 A1.1 1.1 0 0 1 34.7 35 L34.7 30.32 A1.1 1.1 0 0 1 36.9 30.32 Z" fill="#fff"/>
    <path d="M35.29 35.97 A1.1 1.1 0 0 1 36.31 34.03 L39.73 35.83 A1.1 1.1 0 0 1 38.71 37.77 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.8 35 A9 9 0 1 0 44.8 35 A9 9 0 1 0 26.8 35 Z"/>
    <path d="M26.8 35 A9 9 0 1 0 44.8 35 A9 9 0 1 0 26.8 35 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.1 35 A1.3 1.3 0 0 1 34.5 35 L34.5 30.32 A1.3 1.3 0 0 1 37.1 30.32 Z"/>
    <path class="ko" d="M35.19 36.15 A1.3 1.3 0 0 1 36.41 33.85 L39.83 35.65 A1.3 1.3 0 0 1 38.61 37.95 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="35" r="9"/>
    <g data-part="hands">
    <path d="M35.8 30.32 V35 L39.22 36.8"/>
    </g>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "spin", part: "hands", pivot: [35.8, 35], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
