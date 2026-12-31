// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "key-lock", label: "Key lock", group: "Locks & keys", story: "Key jingles, lock snaps", color: "#F97316", accent: "#5B7CFF", accent2: "#C3CEDB",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#5B7CFF"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: "M19.3 23.25 L21.57 23.25 L29.89 23.25 L31.08 23.25 L38.81 23.25 L42.53 23.25", 2: [2, 6.2], 5: [23, 6.2] },
  parts: { base: null, key: "base", turn: "key", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
