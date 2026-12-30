// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-arrow-down", label: "Layers arrow down", group: "Basic tools", story: "Sheets lift, arrow darts", color: "#10B981", accent: "#FF8F4A", accent2: "#7FE0B8",
  body: "paper", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#D9D2BF" transform="translate(0 1.6)"/>
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#FFF8E8"/>
    <g data-part="middle">
    <path class="sh" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#4FBF92" transform="translate(0 1.6)"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#7FE0B8"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#0A8A60" transform="translate(0 1.6)"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#10B981"/>
    <path class="hl" d="M14 13 L22 9" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="gap" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="s a2" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 0: [46.4, 6.2], 2: [12.2, 6.2] },
  parts: { base: null, middle: "base", top: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "top" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
