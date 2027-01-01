// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mailbox-lock", label: "Mailbox lock", group: "Desk & paper actions", story: "Flag goes up, lock snaps", color: "#F57C20", accent: "#5B7CFF",
  body: "metal", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="25" y="24" width="6" height="20" rx="2" fill="#C75E0E"/>
    <rect class="dt" x="21" y="41" width="14" height="3" rx="1.5" fill="#C75E0E"/>
    <path class="sh" d="M17 8 H39 A4 4 0 0 1 43 12 V23 A3 3 0 0 1 40 26 H16 A3 3 0 0 1 13 23 V12 A4 4 0 0 1 17 8 Z" fill="#C75E0E" transform="translate(0 2)"/>
    <path d="M17 8 H39 A4 4 0 0 1 43 12 V23 A3 3 0 0 1 40 26 H16 A3 3 0 0 1 13 23 V12 A4 4 0 0 1 17 8 Z" fill="#F57C20"/>
    <rect class="hl" x="18" y="10.5" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="sh" d="M11 26 V13 A2.8 4.2 0 0 1 16 13 V26 Z" fill="#7A3606"/>
    <g data-part="door">
    <path class="sh" d="M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z" fill="#C75E0E" transform="translate(0 1.4)"/>
    <path d="M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z" fill="#FFD9B8"/>
    </g>
    <g data-part="flag">
    <path class="sh" d="M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z" fill="#D9A90F" transform="translate(0 1.2)"/>
    <path d="M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z" fill="#FFD23F"/>
    <circle class="dt" cx="37.5" cy="21" r="1" fill="#D9A90F"/>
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
    <rect x="25" y="24" width="6" height="20" rx="2"/>
    <rect class="dt" x="21" y="41" width="14" height="3" rx="1.5"/>
    <path d="M17 8 H39 A4 4 0 0 1 43 12 V23 A3 3 0 0 1 40 26 H16 A3 3 0 0 1 13 23 V12 A4 4 0 0 1 17 8 Z"/>
    <path class="ko" d="M11 26 V13 A2.8 4.2 0 0 1 16 13 V26 Z"/>
    <g data-part="door">
    <path class="gap" d="M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z"/>
    <path d="M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z"/>
    </g>
    <g data-part="flag">
    <path class="gap" d="M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z"/>
    <path d="M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z"/>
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
    <rect class="s" x="25" y="24" width="6" height="20" rx="2"/>
    <path class="dt" d="M21 42.5 H35"/>
    <path class="s" d="M17 8 H39 A4 4 0 0 1 43 12 V23 A3 3 0 0 1 40 26 H16 A3 3 0 0 1 13 23 V12 A4 4 0 0 1 17 8 Z"/>
    <path class="s lt" d="M11 26 V13 A2.8 4.2 0 0 1 16 13 V26 Z"/>
    <g data-part="door">
    <path class="s" d="M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z"/>
    </g>
    <g data-part="flag">
    <path class="s" d="M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: "M28 25.3 L28 42.7", 2: [14, 6.5], 3: "M13.5 24.7 L13.5 11.99", 4: "M12.48 24.72 L12.73 9.3" },
  parts: { base: null, door: "base", flag: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "latch", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
