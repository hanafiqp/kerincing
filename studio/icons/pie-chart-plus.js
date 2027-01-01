// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pie-chart-plus", label: "Pie chart plus", group: "Chart actions", story: "Slice turns, plus spins in", color: "#FF9F1C", accent: "#5B7CFF",
  body: "ui", size: 0.5,
  glass: { front: ["mark"], back: ["base"], top: ["slice"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z" fill="#D97C06" transform="translate(0 1.6)"/>
    <path d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z" fill="#FF9F1C"/>
    <path class="dt" d="M21 26 L9.4 37.6" fill="none" stroke="#FFE3B8" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="hl" x="10" y="18" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="slice">
    <path class="sh" d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z" fill="#D63B6D" transform="translate(0 1.6)"/>
    <path d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z" fill="#FF5D8F"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z"/>
    <g data-part="slice">
    <path class="gap" d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
    <path d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z"/>
    <path class="dt" d="M21 26 L10 37"/>
    <g data-part="slice">
    <path class="s lt" d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [24.2, 7.4] },
  parts: { base: null, slice: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
