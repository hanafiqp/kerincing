// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "archive-clock", label: "Archive clock", group: "Lists & layers", story: "Lid lifts, hands tick", color: "#B07A4F", accent: "#B98CFF", accent2: "#FFB35C",
  body: "paper", size: 1.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="box">
    <path class="sh" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z" fill="#865f47" transform="translate(0 1.6)"/>
    <path d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z" fill="#B07A4F"/>
    <path d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z" fill="#eee2d8"/>
    </g>
    <g data-part="lid">
    <path class="sh" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z" fill="#c18a51" transform="translate(0 1.6)"/>
    <path d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z" fill="#FFB35C"/>
    </g>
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
    <g data-part="base">
    <g data-part="box">
    <path class="gap" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path class="ko" d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z"/>
    </g>
    <g data-part="lid">
    <path class="gap" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    <path d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    </g>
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
    <g data-part="base">
    <g data-part="box">
    <path class="s" d="M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z"/>
    <path class="s lt" d="M20.7 22.6 H27.3 A2.7 2.7 0 0 1 30 25.3 V25.3 A2.7 2.7 0 0 1 27.3 28 H20.7 A2.7 2.7 0 0 1 18 25.3 V25.3 A2.7 2.7 0 0 1 20.7 22.6 Z"/>
    </g>
    <g data-part="lid">
    <path class="s a2" d="M7.2 6 H40.8 A3.6 3.6 0 0 1 44.4 9.6 V14 A3.6 3.6 0 0 1 40.8 17.6 H7.2 A3.6 3.6 0 0 1 3.6 14 V9.6 A3.6 3.6 0 0 1 7.2 6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [100.4, 7.4], 1: "M28.7 25.3 L19.3 25.3", 2: [24.8, 6.9] },
  parts: { base: null, box: "base", lid: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -3], hold: 50, material: "drawer", part: "lid" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
