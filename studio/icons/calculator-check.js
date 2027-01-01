// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calculator-check", label: "Calculator check", group: "Desk & paper actions", story: "Keys tap, check lands", color: "#22C55E", accent: "#FFC83D",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M15 4 H33 A5 5 0 0 1 38 9 V39 A5 5 0 0 1 33 44 H15 A5 5 0 0 1 10 39 V9 A5 5 0 0 1 15 4 Z" fill="#16994A" transform="translate(0 2)"/>
    <path d="M15 4 H33 A5 5 0 0 1 38 9 V39 A5 5 0 0 1 33 44 H15 A5 5 0 0 1 10 39 V9 A5 5 0 0 1 15 4 Z" fill="#22C55E"/>
    <rect x="13.5" y="8" width="21" height="9.5" rx="3" fill="#0F4D29"/>
    <g data-part="screenGlow" opacity="0">
    <rect x="13.5" y="8" width="21" height="9.5" rx="3" fill="#D6F7E2"/>
    <rect class="dt" x="22" y="11" width="10" height="3.5" rx="1" fill="#16994A"/>
    </g>
    <rect class="dt" x="13.5" y="21.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="18.9" y="21.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="24.3" y="21.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="29.700000000000003" y="21.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="13.5" y="26.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="18.9" y="26.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="24.3" y="26.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="29.700000000000003" y="26.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="13.5" y="31.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="18.9" y="31.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="24.3" y="31.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="13.5" y="36.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="18.9" y="36.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="dt" x="24.3" y="36.5" width="4.4" height="4" rx="1.4" fill="#D6F7E2"/>
    <rect class="sh" x="29.5" y="32.5" width="5" height="9" rx="2.5" fill="#D97C06"/>
    <rect data-part="eq" x="29.5" y="31.5" width="5" height="9" rx="2.5" fill="#FF9F1C"/>
    <rect class="hl" x="13" y="5.6" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M15 4 H33 A5 5 0 0 1 38 9 V39 A5 5 0 0 1 33 44 H15 A5 5 0 0 1 10 39 V9 A5 5 0 0 1 15 4 Z"/>
    <rect class="ko" x="13.5" y="8" width="21" height="9.5" rx="3"/>
    <g data-part="screenGlow" opacity="0">
    <rect x="21.5" y="10.5" width="10.5" height="4.5" rx="1.5"/>
    </g>
    <rect class="ko dt" x="13.5" y="21.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="18.9" y="21.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="24.3" y="21.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="29.700000000000003" y="21.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="13.5" y="26.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="18.9" y="26.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="24.3" y="26.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="29.700000000000003" y="26.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="13.5" y="31.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="18.9" y="31.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="24.3" y="31.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="13.5" y="36.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="18.9" y="36.5" width="4.4" height="4" rx="1.4"/>
    <rect class="ko dt" x="24.3" y="36.5" width="4.4" height="4" rx="1.4"/>
    <rect data-part="eq" class="ko" x="29.5" y="31.5" width="5" height="9" rx="2.5"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M15 4 H33 A5 5 0 0 1 38 9 V39 A5 5 0 0 1 33 44 H15 A5 5 0 0 1 10 39 V9 A5 5 0 0 1 15 4 Z"/>
    <rect class="s lt" x="13.5" y="8" width="21" height="9.5" rx="3"/>
    <g data-part="screenGlow" opacity="0">
    <path d="M23 12.8 H31"/>
    </g>
    <path class="dt" d="M15 23.5 H25.5 M15 29.5 H25.5 M15 35.5 H25.5"/>
    <rect data-part="eq" class="s lt" x="29.5" y="31.5" width="5" height="9" rx="2.5"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { base: null, screenGlow: "base", eq: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
