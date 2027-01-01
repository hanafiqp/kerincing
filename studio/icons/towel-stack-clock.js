// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "towel-stack-clock", label: "Towel stack clock", group: "Laundry & cleaning actions", story: "Towels settle, hands tick", color: "#F06595", accent: "#B98CFF",
  body: "cloth", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z" fill="#C2255C" transform="translate(0 1.4)"/>
    <path d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z" fill="#F06595"/>
    <rect class="dt" x="5" y="40" width="38" height="1.6" fill="#fff" opacity=".6"/>
    <path class="sh" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z" fill="#E8CFB0" transform="translate(0 1.2)"/>
    <path d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z" fill="#FFF4E6"/>
    <rect class="dt" x="6" y="31" width="36" height="1.6" fill="#F06595" opacity=".5"/>
    <path class="sh" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#C2255C" transform="translate(0 1.2)"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#F06595"/>
    <rect class="dt" x="7" y="22" width="34" height="1.6" fill="#fff" opacity=".6"/>
    <g data-part="fold">
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#F06595"/>
    <rect class="dt" x="7" y="22" width="34" height="1.6" fill="#fff" opacity=".6"/>
    <rect class="hl" x="11" y="18" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#FFDEEB"/>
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
    <path d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z"/>
    <path class="gap" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <rect class="ko dt" x="6" y="31" width="36" height="1.6"/>
    <g data-part="fold">
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <rect class="ko dt" x="7" y="22" width="34" height="1.6"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="t2" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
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
    <path class="s" d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z"/>
    <path class="s lt" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path class="s" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="dt" d="M10 39 H38"/>
    <g data-part="fold">
    <path class="s" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="dt" d="M11 21 H37"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path class="s lt" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [60.8, 6.4] },
  parts: { base: null, fold: "base", foldBack: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
