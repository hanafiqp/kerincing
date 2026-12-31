// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bus-star", label: "Bus star", group: "Rides", story: "Bus stops, star twirls", color: "#8B5CF6", accent: "#FFC83D",
  body: "metal", size: 3.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 H4 V12 A4 4 0 0 1 8 8 Z" fill="#6236C9" transform="translate(0 1.5)"/>
    <path d="M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 H4 V12 A4 4 0 0 1 8 8 Z" fill="#8B5CF6"/>
    <rect x="7" y="11" width="26" height="9" rx="2" fill="#E4DAFF"/>
    <rect class="dt" x="15.2" y="11" width="1.6" height="9" fill="#8B5CF6"/>
    <rect class="dt" x="24.2" y="11" width="1.6" height="9" fill="#8B5CF6"/>
    <rect class="dt" x="7" y="23.5" width="26" height="1.6" rx=".8" fill="#6236C9"/>
    <rect class="hl" x="8" y="26.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect x="36.5" y="11" width="4.5" height="21" rx="1.2" fill="#3B2A6B"/>
    <g data-part="door">
    <rect x="36.5" y="11" width="4.5" height="21" rx="1.2" fill="#A78BFA"/>
    <rect class="dt" x="37.4" y="12.5" width="2.7" height="7" rx=".8" fill="#E4DAFF"/>
    </g>
    <rect class="dt" x="41.8" y="28" width="2.2" height="3" rx="1" fill="#FFE6A3"/>
    <g data-part="wheelB">
    <circle cx="12" cy="35" r="4" fill="#3A3F4B"/>
    <rect class="dt" x="11.2" y="32.3" width="1.6" height="5.4" rx=".8" fill="#E4DAFF"/>
    </g>
    <g data-part="wheelF">
    <circle cx="27" cy="35" r="4" fill="#3A3F4B"/>
    <rect class="dt" x="26.2" y="32.3" width="1.6" height="5.4" rx=".8" fill="#E4DAFF"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 A1.5 1.5 0 0 1 4 33.5 V12 A4 4 0 0 1 8 8 Z"/>
    <rect class="ko" x="7" y="11" width="26" height="9" rx="3"/>
    <rect class="dt" x="15.2" y="11" width="1.6" height="9"/>
    <rect class="dt" x="24.2" y="11" width="1.6" height="9"/>
    <rect class="ko dt" x="7" y="23.5" width="26" height="1.6" rx=".8"/>
    <rect class="ko" x="36.5" y="11" width="4.5" height="21" rx="1.2"/>
    <g data-part="door">
    <rect class="gap" x="36.5" y="11" width="4.5" height="21" rx="1.2"/>
    <rect x="36.5" y="11" width="4.5" height="21" rx="1.2"/>
    <rect class="ko dt" x="37.4" y="12.5" width="2.7" height="7" rx=".8"/>
    </g>
    <g data-part="wheelB">
    <circle cx="12" cy="35" r="4"/>
    <circle class="ko" cx="12" cy="35" r="1.4"/>
    </g>
    <g data-part="wheelF">
    <circle cx="27" cy="35" r="4"/>
    <circle class="ko" cx="27" cy="35" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8 8 H39 A5 5 0 0 1 44 13 V32 A3 3 0 0 1 41 35 H34 A7 7 0 0 0 20 35 H19 A7 7 0 0 0 5 35 A1.5 1.5 0 0 1 4 33.5 V12 A4 4 0 0 1 8 8 Z"/>
    <rect class="s lt" x="7" y="11" width="26" height="9" rx="3"/>
    <rect class="s lt" x="36.5" y="11" width="4.5" height="21" rx="2"/>
    <g data-part="door">
    <rect class="s" x="36.5" y="11" width="4.5" height="21" rx="2"/>
    </g>
    <g data-part="wheelB">
    <circle class="s" cx="12" cy="35" r="3.5"/>
    </g>
    <g data-part="wheelF">
    <circle class="s" cx="27" cy="35" r="3.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [40.4, 7.4], 2: "M38.75 12.3 L38.75 30.7", 3: "M38.75 12.3 L38.75 30.7" },
  parts: { base: null, door: "base", wheelB: "base", wheelF: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -1.6], hold: 50, sfx: "horn", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
