// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "passport-lock", label: "Passport lock", group: "Travel actions", story: "Passport opens, lock snaps", color: "#D9456E", accent: "#FFC83D",
  body: "paper", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z" fill="#DCD3C1" transform="translate(0 2)"/>
    <path d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z" fill="#FBF6EC"/>
    <rect x="16" y="10" width="7.5" height="9.5" rx="1.2" fill="#F8CCD8"/>
    <rect class="dt" x="26" y="11" width="7" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="26" y="15" width="5" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="24" width="17" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="28" width="13" height="2" rx="1" fill="#F8CCD8"/>
    <rect class="dt" x="16" y="35" width="17" height="1.8" rx=".9" fill="#DCD3C1"/>
    <rect class="dt" x="16" y="38.2" width="17" height="1.8" rx=".9" fill="#DCD3C1"/>
    <g data-part="cover">
    <path class="sh" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#A82D52" transform="translate(0 2)"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#D9456E"/>
    <circle cx="24.25" cy="19" r="6" fill="#F4C752"/>
    <g class="dt" fill="none" stroke="#D9456E" stroke-width="1.6">
    <ellipse cx="24.25" cy="19" rx="2.4" ry="5.2"/>
    <path d="M19.5 19 H29"/>
    </g>
    <rect class="dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1" fill="#F4C752"/>
    <rect class="dt" x="19.5" y="32.8" width="9.5" height="2" rx="1" fill="#F4C752" opacity=".7"/>
    <rect class="dt" x="21.75" y="37" width="5" height="3.2" rx="1" fill="none" stroke="#F4C752" stroke-width="1.6"/>
    <rect class="hl" x="15.5" y="8" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z" fill="#A82D52"/>
    <rect class="dt" x="15" y="8" width="18.5" height="32" rx="2" fill="#D9456E"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z"/>
    <rect class="ko" x="16" y="10" width="7.5" height="9.5" rx="2.2"/>
    <rect class="ko dt" x="16" y="24" width="17" height="2" rx="1"/>
    <rect class="ko dt" x="16" y="28" width="13" height="2" rx="1"/>
    <g data-part="cover">
    <path class="gap" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <circle class="ko" cx="24.25" cy="19" r="6.2"/>
    <circle cx="24.25" cy="19" r="3"/>
    <rect class="ko dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path class="gap" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <path d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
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
    <path class="s lt" d="M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z"/>
    <rect class="s" x="16.5" y="10.5" width="7" height="8.5" rx="2"/>
    <path class="dt" d="M16.5 25 H32 M16.5 29.5 H28"/>
    <g data-part="cover">
    <path class="s" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    <circle class="s lt" cx="24.25" cy="19" r="5.2"/>
    <path class="dt" d="M18.5 31 H30"/>
    </g>
    <g data-part="coverIn" opacity="0">
    <path class="s" d="M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: {},
  parts: { base: null, cover: "base", coverIn: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
