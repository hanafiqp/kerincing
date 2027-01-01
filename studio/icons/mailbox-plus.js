// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mailbox-plus", label: "Mailbox plus", group: "Desk & paper actions", story: "Flag goes up, plus spins in", color: "#F57C20", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: "M28 25.3 L28 42.7", 2: [14, 6.5], 3: "M13.5 24.7 L13.5 11.99", 4: "M12.48 24.72 L12.73 9.3", 6: [0.2, 6.2] },
  parts: { base: null, door: "base", flag: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "latch", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
