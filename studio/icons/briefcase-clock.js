// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "briefcase-clock", label: "Briefcase clock", group: "Work & school", story: "Case swings, hands tick", color: "#B9743F", accent: "#B98CFF",
  body: "leather", size: 1.2,
  glass: { front: ["mark"], back: ["case"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z" fill="#8d5b3b" transform="translate(0 1.6)"/>
    <path d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z" fill="#B9743F"/>
    <path class="sh" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z" fill="#8d5b3b" transform="translate(0 1.6)"/>
    <path d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z" fill="#B9743F"/>
    <path d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z" fill="#f0e0d5"/>
    <path d="M4 25 H19 M29 25 H44" stroke="#6E4120" stroke-width="2" fill="none"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path class="gap" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path class="gap" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path class="ko" d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z"/>
    <path class="ko" d="M5 26.2 A1.2 1.2 0 0 1 5 23.8 L17 23.8 A1.2 1.2 0 0 1 17 26.2 Z"/>
    <path class="ko" d="M31 26.2 A1.2 1.2 0 0 1 31 23.8 L43 23.8 A1.2 1.2 0 0 1 43 26.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path class="s" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path class="s lt" d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z"/>
    <path d="M4 25 H19 M29 25 H44"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M17.2 13.72 L17.23 10.86 Q17.23 10.03 17.5 9.25 Q17.78 8.47 18.37 7.9 L18.5 7.78 Q19.23 7.08 20.2 6.86 L20.27 6.84 Q21.31 6.6 22.38 6.6 L26.07 6.61 Q27.17 6.61 28.21 7 Q29.24 7.38 29.86 8.29 L29.95 8.43 Q30.66 9.48 30.7 10.75 L30.81 13.77", 1: [29, 7.4] },
  parts: { case: null, mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "case", pivot: [24, 6], amp: 6, cycles: 1, tone: "none", sfx: "clasp" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
