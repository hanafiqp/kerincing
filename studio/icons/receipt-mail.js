// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "receipt-mail", label: "Receipt mail", group: "Card & cash", story: "Receipt feeds, letter hops", color: "#14B8A6", accent: "#3F9BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z" fill="#fff"/>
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
    <path class="ko" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z"/>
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
    <path class="s lt" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z"/>
    <path d="M32.7 33.2 L35.6 35.4 L38.5 33.2"/>
    </g>`,
  pen: { 0: [24.2, 6.9], 3: "M30.7 24 L17.3 24", 6: [46.4, 6.2] },
  parts: { base: null, receipt: "base", top: "receipt", stub: "receipt", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
