// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "towel-stack-heart", label: "Towel stack heart", group: "Laundry & cleaning actions", story: "Towels settle, heart beats", color: "#F06595", accent: "#FFC83D",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 0: [57.8, 6.4] },
  parts: { base: null, fold: "base", foldBack: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
