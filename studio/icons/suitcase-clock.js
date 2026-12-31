// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "suitcase-clock", label: "Suitcase clock", group: "Flights & bags", story: "Case lands on its feet, hands tick", color: "#FF8A3D", accent: "#B98CFF",
  body: "leather", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="case" style="transform-box:fill-box;transform-origin:50% 100%">
    <g data-part="body">
    <path class="sh" d="M6 22 H42 V35 A5 5 0 0 1 37 40 H11 A5 5 0 0 1 6 35 Z" fill="#D9631F" transform="translate(0 2)"/>
    <path d="M6 22 H42 V35 A5 5 0 0 1 37 40 H11 A5 5 0 0 1 6 35 Z" fill="#FF8A3D"/>
    <rect class="dt" x="14" y="26.5" width="3.2" height="10" rx="1.6" fill="#FFD6BA" opacity=".85"/>
    <rect class="dt" x="30.8" y="26.5" width="3.2" height="10" rx="1.6" fill="#FFD6BA" opacity=".85"/>
    <rect class="dt" x="13.6" y="23" width="3.3" height="2.2" rx=".8" fill="#D9631F"/>
    <rect class="dt" x="31.1" y="23" width="3.3" height="2.2" rx=".8" fill="#D9631F"/>
    </g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
    <path d="M19 14 V10.8 A2.8 2.8 0 0 1 21.8 8 H26.2 A2.8 2.8 0 0 1 29 10.8 V14" fill="none" stroke="#D9631F" stroke-width="3.4" stroke-linecap="round"/>
    <path class="sh" d="M11 14 H37 A5 5 0 0 1 42 19 V22.5 H6 V19 A5 5 0 0 1 11 14 Z" fill="#D9631F" transform="translate(0 1.6)"/>
    <path d="M11 14 H37 A5 5 0 0 1 42 19 V22.5 H6 V19 A5 5 0 0 1 11 14 Z" fill="#FF8A3D"/>
    <rect class="hl" x="10" y="16" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="latchL" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect x="12.5" y="19.5" width="5.5" height="6" rx="1.6" fill="#FFD6BA"/>
    <rect class="dt" x="14.4" y="22.4" width="1.7" height="1.7" rx=".6" fill="#D9631F"/>
    </g>
    <g data-part="latchR" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect x="30" y="19.5" width="5.5" height="6" rx="1.6" fill="#FFD6BA"/>
    <rect class="dt" x="31.9" y="22.4" width="1.7" height="1.7" rx=".6" fill="#D9631F"/>
    </g>
    </g>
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
    <g data-part="case" style="transform-box:fill-box;transform-origin:50% 100%">
    <g data-part="body">
    <path d="M6 22 H42 V35 A5 5 0 0 1 37 40 H11 A5 5 0 0 1 6 35 Z"/>
    <rect class="ko dt" x="14" y="27" width="3" height="9.5" rx="1.5"/>
    <rect class="ko dt" x="31" y="27" width="3" height="9.5" rx="1.5"/>
    </g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
    <path d="M17.5 15 V10.5 A4.5 4.5 0 0 1 22 6 H26 A4.5 4.5 0 0 1 30.5 10.5 V15 H27 V11 A1.5 1.5 0 0 0 25.5 9.5 H22.5 A1.5 1.5 0 0 0 21 11 V15 Z"/>
    <rect class="gap" x="6" y="22.5" width="36" height=".01"/>
    <path d="M11 14 H37 A5 5 0 0 1 42 19 V22.5 H6 V19 A5 5 0 0 1 11 14 Z"/>
    <g data-part="latchL" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect class="gap" x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/>
    <rect x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/>
    </g>
    <g data-part="latchR" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect class="gap" x="30" y="19.5" width="5.5" height="6" rx="2.2"/>
    <rect x="30" y="19.5" width="5.5" height="6" rx="2.2"/>
    </g>
    </g>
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
    <g data-part="case" style="transform-box:fill-box;transform-origin:50% 100%">
    <g data-part="body">
    <path class="s" d="M6 22 H42 V35 A5 5 0 0 1 37 40 H11 A5 5 0 0 1 6 35 Z"/>
    <path class="dt" d="M15.6 28 V35 M32.4 28 V35"/>
    </g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
    <path class="s" d="M17.5 15 V10.5 A4.5 4.5 0 0 1 22 6 H26 A4.5 4.5 0 0 1 30.5 10.5 V15 H27 V11 A1.5 1.5 0 0 0 25.5 9.5 H22.5 A1.5 1.5 0 0 0 21 11 V15 Z"/>
    <path class="s" d="M11 14 H37 A5 5 0 0 1 42 19 V22.5 H6 V19 A5 5 0 0 1 11 14 Z"/>
    <g data-part="latchL" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect class="s lt" x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/>
    </g>
    <g data-part="latchR" style="transform-box:fill-box;transform-origin:50% 0%">
    <rect class="s lt" x="30" y="19.5" width="5.5" height="6" rx="2.2"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.2], 2: "M19.25 13.72 L19.27 11.28 Q19.28 10.56 19.49 9.87 Q19.71 9.18 20.23 8.68 L20.27 8.65 Q20.83 8.12 21.58 7.96 L21.7 7.93 Q22.57 7.75 23.46 7.76 L25.21 7.79 Q26.16 7.8 27.02 8.22 L27.1 8.26 Q27.87 8.63 28.27 9.39 Q28.66 10.15 28.69 11.01 L28.76 13.74", 6: [3.2, 6.2] },
  parts: { base: null, case: "base", body: "case", lid: "case", latchL: "lid", latchR: "lid", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
