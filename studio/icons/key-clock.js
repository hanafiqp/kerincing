// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "key-clock", label: "Key clock", group: "Locks & keys", story: "Key jingles, hands tick", color: "#F97316", accent: "#B98CFF", accent2: "#C3CEDB",
  body: "metal", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="key">
    <g data-part="turn">
    <path class="sh" d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z" fill="#8F9DB0" transform="translate(0 1.2)"/>
    <path d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z" fill="#C3CEDB"/>
    <rect class="dt" x="22" y="22.4" width="16" height="1.8" rx=".9" fill="#8F9DB0"/>
    <path class="sh" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#C9560A" transform="translate(0 1.6)"/>
    <path d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#F97316"/>
    <circle cx="9.5" cy="24" r="2.6" fill="#C9560A"/>
    <rect class="hl" x="12.5" y="15.5" width="4" height="1.6" rx=".8" fill="#fff" opacity=".4"/>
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
    <g data-part="key">
    <g data-part="turn">
    <path d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z"/>
    <path class="gap" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <path d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <circle class="ko" cx="9.5" cy="24" r="2.6"/>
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
    <g data-part="key">
    <g data-part="turn">
    <path class="s a2" d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z"/>
    <path class="dt" d="M23 23.3 H37"/>
    <path class="s" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <circle class="dot" cx="9.5" cy="24" r="2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M19.3 23.25 L21.57 23.25 L29.89 23.25 L31.08 23.25 L38.81 23.25 L42.53 23.25", 2: [2, 6.2], 4: [48.2, 6.2] },
  parts: { base: null, key: "base", turn: "key", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
