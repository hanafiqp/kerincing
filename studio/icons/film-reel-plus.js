// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "film-reel-plus", label: "Film reel plus", group: "Photo & film actions", story: "Reel turns, plus spins in", color: "#6B7CFF", accent: "#FFC83D", accent2: "#FFB020",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: "M21.3 34.5 L42.7 34.5", 1: [59.6, 7.3] },
  parts: { base: null, film: "base", reel: "base", mark: null },
  motion: [
    { verb: "spin", pivot: [24, 24], turns: 0.5, duration: 420, sfx: "shutter", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
