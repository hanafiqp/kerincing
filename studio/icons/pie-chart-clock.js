// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pie-chart-clock", label: "Pie chart clock", group: "Chart actions", story: "Slice turns, hands tick", color: "#FF9F1C", accent: "#B98CFF",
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
    <path d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z"/>
    <g data-part="slice">
    <path class="gap" d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
    <path d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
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
    <path class="s" d="M21 26 V9.5 A16.5 16.5 0 1 0 37.5 26 Z"/>
    <path class="dt" d="M21 26 L10 37"/>
    <g data-part="slice">
    <path class="s lt" d="M21 26 V9.5 A16.5 16.5 0 0 1 37.5 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [24.2, 7.4] },
  parts: { base: null, slice: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
