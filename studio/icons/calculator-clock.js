// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calculator-clock", label: "Calculator clock", group: "Desk & paper actions", story: "Keys tap, hands tick", color: "#22C55E", accent: "#B98CFF",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { base: null, screenGlow: "base", eq: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "touch", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
