// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "receipt-pound", label: "Receipt pound", group: "Money actions", story: "Receipt feeds, pound chimes", color: "#14B8A6", accent: "#FF6FA5",
  body: "paper", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(6 24 24)">
    <g data-part="receipt">
    <g data-part="top">
    <path class="sh" d="M14 5 H34 A2 2 0 0 1 36 7 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V7 A2 2 0 0 1 14 5 Z" fill="#D9D1C1" transform="translate(0 1.5)"/>
    <path d="M14 5 H34 A2 2 0 0 1 36 7 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V7 A2 2 0 0 1 14 5 Z" fill="#FAF7F0"/>
    <rect class="dt" x="16" y="10" width="12" height="2" rx="1" fill="#8D93A1"/>
    <rect class="dt" x="16" y="15" width="16" height="2" rx="1" fill="#8D93A1" opacity=".55"/>
    <rect class="dt" x="16" y="19" width="10" height="2" rx="1" fill="#8D93A1" opacity=".55"/>
    <rect x="16" y="23.5" width="16" height="3" rx="1.5" fill="#14B8A6"/>
    </g>
    <g data-part="stub">
    <path class="sh" d="M12 29 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L36 29 V41 L34 43 L32 41 L30 43 L28 41 L26 43 L24 41 L22 43 L20 41 L18 43 L16 41 L14 43 L12 41 Z" fill="#D9D1C1" transform="translate(0 1.5)"/>
    <path d="M12 29 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L36 29 V41 L34 43 L32 41 L30 43 L28 41 L26 43 L24 41 L22 43 L20 41 L18 43 L16 41 L14 43 L12 41 Z" fill="#FAF7F0"/>
    <rect class="dt" x="16" y="33.5" width="1.2" height="5" fill="#8D93A1"/>
    <rect class="dt" x="18.4" y="33.5" width="0.8" height="5" fill="#8D93A1"/>
    <rect class="dt" x="20.2" y="33.5" width="1.8" height="5" fill="#8D93A1"/>
    <rect class="dt" x="23" y="33.5" width="0.8" height="5" fill="#8D93A1"/>
    <rect class="dt" x="25" y="33.5" width="1.4" height="5" fill="#8D93A1"/>
    <rect class="dt" x="27.6" y="33.5" width="0.8" height="5" fill="#8D93A1"/>
    <rect class="dt" x="29.4" y="33.5" width="1.6" height="5" fill="#8D93A1"/>
    <rect class="dt" x="31.8" y="33.5" width="0.8" height="5" fill="#8D93A1"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c15787" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF6FA5"/>
    <path d="M39.02 31.85 Q39.47 31.63 39.26 31.18 L39.26 31.18 Q39.05 30.73 38.69 30.38 L38.61 30.31 Q38.18 29.89 37.62 29.65 L37.62 29.65 Q37.07 29.41 36.46 29.38 L36.46 29.38 Q35.86 29.35 35.28 29.53 L35.28 29.53 Q34.71 29.72 34.23 30.1 L34.23 30.1 Q33.76 30.47 33.45 30.99 L33.42 31.04 Q33.14 31.51 33.04 32.05 L33.04 32.05 Q32.94 32.6 32.94 33.15 L32.94 35.03 Q32.94 35.83 32.58 36.54 L31.38 38.94 Q31.02 39.66 31.82 39.66 L37.44 39.66 Q38.6 39.66 38.6 38.5 L38.6 38.5 Q38.6 37.34 37.44 37.34 L35.32 37.34 Q34.78 37.34 35.02 36.86 L35.02 36.86 Q35.26 36.37 35.26 35.83 L35.26 33.04 Q35.26 32.8 35.3 32.57 L35.31 32.52 Q35.34 32.34 35.44 32.18 L35.44 32.18 Q35.53 32.03 35.68 31.91 L35.68 31.91 Q35.82 31.8 35.99 31.74 L35.99 31.74 Q36.17 31.69 36.35 31.7 L36.35 31.7 Q36.53 31.71 36.7 31.78 L36.7 31.78 Q36.87 31.85 37 31.98 L37 31.98 Q37.13 32.11 37.21 32.27 L37.25 32.37 Q37.38 32.63 37.64 32.5 Z" fill="#fff"/>
    <path d="M32.5 35.3 Q32.5 36.46 33.66 36.46 L35.74 36.46 Q36.9 36.46 36.9 35.3 L36.9 35.3 Q36.9 34.14 35.74 34.14 L33.66 34.14 Q32.5 34.14 32.5 35.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g transform="rotate(6 24 24)">
    <g data-part="receipt">
    <g data-part="top">
    <path d="M15 5 H33 A3 3 0 0 1 36 8 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V8 A3 3 0 0 1 15 5 Z"/>
    <rect class="ko" x="16" y="9" width="12" height="3" rx="1.5"/>
    <rect class="ko dt" x="16" y="15" width="16" height="2" rx="1"/>
    <rect class="ko dt" x="16" y="18.5" width="10" height="2" rx="1"/>
    <rect class="ko" x="16" y="23" width="16" height="3" rx="1.5"/>
    </g>
    <g data-part="stub">
    <path class="gap" d="M13 29.6 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L35 29.6"/>
    <path d="M12 29 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L36 29 V41 L34 43 L32 41 L30 43 L28 41 L26 43 L24 41 L22 43 L20 41 L18 43 L16 41 L14 43 L12 41 Z"/>
    <path class="ko dt" d="M16 33.5 h1.6 v5 h-1.6 Z M19.4 33.5 h1 v5 h-1 Z M22.2 33.5 h2 v5 h-2 Z M26 33.5 h1 v5 h-1 Z M28.8 33.5 h1.6 v5 h-1.6 Z M31.4 33.5 h0.8 v5 h-0.8 Z"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M39.02 31.85 Q39.47 31.63 39.26 31.18 L39.26 31.18 Q39.05 30.73 38.69 30.38 L38.61 30.31 Q38.18 29.89 37.62 29.65 L37.62 29.65 Q37.07 29.41 36.46 29.38 L36.46 29.38 Q35.86 29.35 35.28 29.53 L35.28 29.53 Q34.71 29.72 34.23 30.1 L34.23 30.1 Q33.76 30.47 33.45 30.99 L33.42 31.04 Q33.14 31.51 33.04 32.05 L33.04 32.05 Q32.94 32.6 32.94 33.15 L32.94 35.03 Q32.94 35.83 32.58 36.54 L31.38 38.94 Q31.02 39.66 31.82 39.66 L37.44 39.66 Q38.6 39.66 38.6 38.5 L38.6 38.5 Q38.6 37.34 37.44 37.34 L35.32 37.34 Q34.78 37.34 35.02 36.86 L35.02 36.86 Q35.26 36.37 35.26 35.83 L35.26 33.04 Q35.26 32.8 35.3 32.57 L35.31 32.52 Q35.34 32.34 35.44 32.18 L35.44 32.18 Q35.53 32.03 35.68 31.91 L35.68 31.91 Q35.82 31.8 35.99 31.74 L35.99 31.74 Q36.17 31.69 36.35 31.7 L36.35 31.7 Q36.53 31.71 36.7 31.78 L36.7 31.78 Q36.87 31.85 37 31.98 L37 31.98 Q37.13 32.11 37.21 32.27 L37.25 32.37 Q37.38 32.63 37.64 32.5 Z"/>
    <path class="ko" d="M32.5 35.3 Q32.5 36.46 33.66 36.46 L35.74 36.46 Q36.9 36.46 36.9 35.3 L36.9 35.3 Q36.9 34.14 35.74 34.14 L33.66 34.14 Q32.5 34.14 32.5 35.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(6 24 24)">
    <g data-part="receipt">
    <g data-part="top">
    <path class="s lt" d="M15 5 H33 A3 3 0 0 1 36 8 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V8 A3 3 0 0 1 15 5 Z"/>
    <path d="M16.5 10.5 H27.5"/>
    <path class="dt" d="M16.5 15 H31.5 M16.5 18.5 H25.5"/>
    <rect class="s" x="16" y="22" width="16" height="4" rx="2"/>
    </g>
    <g data-part="stub">
    <path class="s lt" d="M12 29 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L36 29 V41 L34 43 L32 41 L30 43 L28 41 L26 43 L24 41 L22 43 L20 41 L18 43 L16 41 L14 43 L12 41 Z"/>
    <path class="dt" d="M17 34 V38 M21.5 34 V38 M26.5 34 V38 M31 34 V38"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M38.43 32.13 L38.09 31.42 L37.52 30.87 L36.8 30.56 L36.01 30.52 L35.26 30.76 L34.65 31.25 L34.24 31.93 L34.1 32.7 L34.1 36.1 L32.9 38.5 L38.6 38.5 M32.5 35.3 L36.9 35.3"/>
    </g>`,
  pen: { 0: [24.2, 6.9], 3: "M30.7 24 L17.3 24", 6: [47.6, 6.2] },
  parts: { base: null, receipt: "base", top: "receipt", stub: "receipt", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 10, cycles: 2, tone: "none", sfx: "coin", delay: 150 },
  ],
};
