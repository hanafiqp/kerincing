// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "suitcase-tag", label: "Suitcase tag", group: "Flights & bags", story: "Case lands on its feet, tag swings", color: "#FF8A3D", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M31.3 31.6 Q31.3 30.3 32.6 30.3 L35.1 30.3 Q35.7 30.3 36.12 30.72 L39.39 33.99 Q40.1 34.7 39.39 35.41 L36.41 38.39 Q35.7 39.1 34.99 38.39 L31.72 35.12 Q31.3 34.7 31.3 34.1 Z M32.5 32.5 A1 1 0 1 0 34.5 32.5 A1 1 0 1 0 32.5 32.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.3 31.6 Q31.3 30.3 32.6 30.3 L35.1 30.3 Q35.7 30.3 36.12 30.72 L39.39 33.99 Q40.1 34.7 39.39 35.41 L36.41 38.39 Q35.7 39.1 34.99 38.39 L31.72 35.12 Q31.3 34.7 31.3 34.1 Z M32.5 32.5 A1 1 0 1 0 34.5 32.5 A1 1 0 1 0 32.5 32.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.3 31.6 Q31.3 30.3 32.6 30.3 L35.1 30.3 Q35.7 30.3 36.12 30.72 L39.39 33.99 Q40.1 34.7 39.39 35.41 L36.41 38.39 Q35.7 39.1 34.99 38.39 L31.72 35.12 Q31.3 34.7 31.3 34.1 Z"/>
    <path class="s" d="M32.5 32.5 A1 1 0 1 0 34.5 32.5 A1 1 0 1 0 32.5 32.5 Z"/>
    </g>`,
  pen: { 0: [73.4, 7.2], 2: "M19.25 13.72 L19.27 11.28 Q19.28 10.56 19.49 9.87 Q19.71 9.18 20.23 8.68 L20.27 8.65 Q20.83 8.12 21.58 7.96 L21.7 7.93 Q22.57 7.75 23.46 7.76 L25.21 7.79 Q26.16 7.8 27.02 8.22 L27.1 8.26 Q27.87 8.63 28.27 9.39 Q28.66 10.15 28.69 11.01 L28.76 13.74", 3: [24.2, 6.2] },
  parts: { base: null, case: "base", body: "case", lid: "case", latchL: "lid", latchR: "lid", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150 },
  ],
};
