// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mailbox-mail", label: "Mailbox mail", group: "Desk & paper actions", story: "Flag goes up, letter hops", color: "#F57C20", accent: "#3F9BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z"/>
    <path d="M32.7 33.2 L35.6 35.4 L38.5 33.2"/>
    </g>`,
  pen: { 0: "M28 25.3 L28 42.7", 2: [14, 6.5], 3: "M13.5 24.7 L13.5 11.99", 4: "M12.48 24.72 L12.73 9.3", 6: [0.2, 6.2] },
  parts: { base: null, door: "base", flag: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "latch", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
