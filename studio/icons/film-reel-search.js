// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "film-reel-search", label: "Film reel search", group: "Photo & film actions", story: "Reel turns, lens looks round", color: "#6B7CFF", accent: "#46C8FF", accent2: "#FFB020",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="film">
    <path class="sh" d="M20 31.5 H42 A2 2 0 0 1 44 33.5 V35.5 A2 2 0 0 1 42 37.5 H20 Z" fill="#D98E00" transform="translate(0 1.2)"/>
    <path d="M20 31.5 H42 A2 2 0 0 1 44 33.5 V35.5 A2 2 0 0 1 42 37.5 H20 Z" fill="#FFB020"/>
    <rect class="dt" x="27" y="33.3" width="2.4" height="2.4" rx=".6" fill="#FFF0C2"/>
    <rect class="dt" x="32" y="33.3" width="2.4" height="2.4" rx=".6" fill="#FFF0C2"/>
    <rect class="dt" x="37" y="33.3" width="2.4" height="2.4" rx=".6" fill="#FFF0C2"/>
    </g>
    <g data-part="reel">
    <path class="sh" d="M5 21 A17 17 0 1 0 39 21 A17 17 0 1 0 5 21 Z" fill="#4A59D9" transform="translate(0 1.6)"/>
    <path d="M5 21 A17 17 0 1 0 39 21 A17 17 0 1 0 5 21 Z" fill="#6B7CFF"/>
    <circle cx="22" cy="11.5" r="4.5" fill="#E2E6FF"/>
    <circle cx="30.23" cy="25.75" r="4.5" fill="#E2E6FF"/>
    <circle cx="13.77" cy="25.75" r="4.5" fill="#E2E6FF"/>
    <circle class="dt" cx="22" cy="21" r="2.2" fill="#4A59D9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="film">
    <path d="M20 31.5 H42 A2 2 0 0 1 44 33.5 V35.5 A2 2 0 0 1 42 37.5 H20 Z"/>
    </g>
    <g data-part="reel">
    <path class="gap" d="M5 21 A17 17 0 1 0 39 21 A17 17 0 1 0 5 21 Z"/>
    <path d="M5 21 A17 17 0 1 0 39 21 A17 17 0 1 0 5 21 Z"/>
    <circle class="ko" cx="22" cy="11.5" r="4.5"/>
    <circle class="ko" cx="30.23" cy="25.75" r="4.5"/>
    <circle class="ko" cx="13.77" cy="25.75" r="4.5"/>
    <circle class="ko dt" cx="22" cy="21" r="1.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="film">
    <path class="s a2" d="M20 31.5 H42 A2 2 0 0 1 44 33.5 V35.5 A2 2 0 0 1 42 37.5 H20 Z"/>
    </g>
    <g data-part="reel">
    <path class="s" d="M5 21 A17 17 0 1 0 39 21 A17 17 0 1 0 5 21 Z"/>
    <circle class="s lt" cx="22" cy="11.5" r="4.5"/>
    <circle class="s lt" cx="30.23" cy="25.75" r="4.5"/>
    <circle class="s lt" cx="13.77" cy="25.75" r="4.5"/>
    <circle class="dot dt" cx="22" cy="21" r="1.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M21.3 34.5 L42.7 34.5", 1: [59.6, 7.3], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, film: "base", reel: "base", mark: null },
  motion: [
    { verb: "spin", pivot: [24, 24], turns: 0.5, duration: 420, sfx: "shutter", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
