// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "school-lock", label: "School lock", group: "Building actions", story: "School bell rings, lock snaps", color: "#FFB627", accent: "#5B7CFF",
  body: "stone", size: 6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M18 27 V11 L24 4.5 L30 11 V27 Z" fill="#D98E00" transform="translate(0 1.2)"/>
    <path d="M18 27 V11 L24 4.5 L30 11 V27 Z" fill="#F28B2C"/>
    <path d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z" fill="#FFF1CC"/>
    <g data-part="bell">
    <path d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z" fill="#C9771A" stroke="#C9771A" stroke-width=".8" stroke-linejoin="round"/>
    </g>
    <path class="sh" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z" fill="#D98E00" transform="translate(0 1.4)"/>
    <path d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z" fill="#FFB627"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" fill="#FFF1CC"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" fill="#FFF1CC"/>
    <path class="dt" d="M13 29.5 V36.5 M35 29.5 V36.5" stroke="#FFB627" stroke-width="1.4"/>
    <path d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z" fill="#FFF1CC"/>
    <rect class="hl" x="9" y="27.4" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M18 27 V11 L24 4.5 L30 11 V27 Z"/>
    <path class="ko" d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z"/>
    <g data-part="bell">
    <path d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z"/>
    </g>
    <path class="gap" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <path d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" class="ko"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" class="ko"/>
    <path class="ko" d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z"/>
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
    <path class="s" d="M18 27 V11 L24 4.5 L30 11 V27 Z"/>
    <path class="s lt" d="M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z"/>
    <g data-part="bell">
    <path class="s" d="M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z"/>
    </g>
    <path class="s" d="M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z"/>
    <rect x="9.5" y="29.5" width="7" height="7" rx="1.6" class="s lt"/>
    <rect x="31.5" y="29.5" width="7" height="7" rx="1.6" class="s lt"/>
    <path class="s lt" d="M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 3: [100.4, 7.4] },
  parts: { base: null, bell: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
