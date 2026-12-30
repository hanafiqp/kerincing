// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "archive-check", label: "Archive check", group: "Basic documents", story: "Lid lifts, check lands", color: "#B07A4F", accent: "#2FC274", accent2: "#FFB35C",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [100.4, 7.4], 1: "M28.7 25.3 L19.3 25.3", 2: [24.8, 6.9] },
  parts: { base: null, box: "base", lid: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -3], hold: 50, material: "drawer", part: "lid", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
