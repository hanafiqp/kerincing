// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cafe-front-percent", label: "Cafe front percent", group: "Building actions", story: "Door opens, percent tilts", color: "#C98450", accent: "#9B6BFF",
  body: "wood", size: 4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 19 H40 V44 H8 Z" fill="#9E5F30" transform="translate(0 1.4)"/>
    <path d="M8 19 H40 V44 H8 Z" fill="#C98450"/>
    <rect x="11" y="29" width="14" height="11" rx="2" fill="#FFEBD9"/>
    <path d="M29 44 V31 A2 2 0 0 1 31 29 H35 A2 2 0 0 1 37 31 V44 Z" fill="#FFEBD9"/>
    <path class="sh" d="M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z" fill="#B8402F" transform="translate(0 1.2)"/>
    <path d="M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z" fill="#E85D4A"/>
    <path class="dt" d="M14 18.5 V25.5 M20 18.5 V25.5 M26 18.5 V25.5 M32 18.5 V25.5" stroke="#fff" stroke-width="1.6" opacity=".55"/>
    <path d="M28.5 11 A3.5 3.5 0 0 1 28.5 18 V15.8 A1.3 1.3 0 0 0 28.5 13.2 Z" fill="#E0C6AE"/>
    <path class="sh" d="M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z" fill="#E0C6AE" transform="translate(0 1)"/>
    <path d="M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z" fill="#FFF6EC"/>
    <rect class="dt" x="20" y="12.5" width="6" height="1.6" rx=".8" fill="#C98450"/>
    <g data-part="steam" opacity="0">
    <path data-part="wisps" d="M21 8 Q19.4 6.4 21 4.8 M25.5 8 Q23.9 6.4 25.5 4.8" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z" fill="#fff"/>
    <path d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z" fill="#fff"/>
    <path d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 19 H40 V44 H8 Z"/>
    <rect class="ko" x="11" y="29" width="14" height="11" rx="2"/>
    <path class="ko" d="M29 44 V31 A2 2 0 0 1 31 29 H35 A2 2 0 0 1 37 31 V44 Z"/>
    <path class="gap" d="M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z"/>
    <path d="M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z"/>
    <path d="M28.5 11 A3.5 3.5 0 0 1 28.5 18 V15.8 A1.3 1.3 0 0 0 28.5 13.2 Z"/>
    <path class="gap" d="M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z"/>
    <path d="M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z"/>
    <g data-part="steam" opacity="0">
    <g data-part="wisps">
    <rect x="19.4" y="4.5" width="2.2" height="4" rx="1.1"/>
    <rect x="24" y="4.5" width="2.2" height="4" rx="1.1"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z"/>
    <path class="ko" d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z"/>
    <path class="ko" d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8 19 H40 V44 H8 Z"/>
    <rect class="s lt" x="11" y="29" width="14" height="11" rx="2"/>
    <path class="s lt" d="M29 44 V31 A2 2 0 0 1 31 29 H35 A2 2 0 0 1 37 31 V44 Z"/>
    <path class="s" d="M9.5 18.5 H38.5 A3.5 3.5 0 0 1 42 22 A3.5 3.5 0 0 1 38.5 25.5 H9.5 A3.5 3.5 0 0 1 6 22 A3.5 3.5 0 0 1 9.5 18.5 Z"/>
    <path d="M28.8 12 A2.6 2.6 0 0 1 28.8 17"/>
    <path class="s lt" d="M17.5 10 H28.5 V14 A5 5 0 0 1 23.5 19 H22.5 A5 5 0 0 1 17.5 14 Z"/>
    <g data-part="steam" opacity="0">
    <path data-part="wisps" d="M21 8 Q19.4 6.4 21 4.8 M25.5 8 Q23.9 6.4 25.5 4.8"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 0: [73.4, 7.4], 3: "M40.7 22 L7.3 22" },
  parts: { base: null, steam: "base", wisps: "steam", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "glow", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
