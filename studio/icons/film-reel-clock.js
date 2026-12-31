// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "film-reel-clock", label: "Film reel clock", group: "Photo & film actions", story: "Reel turns, hands tick", color: "#6B7CFF", accent: "#B98CFF", accent2: "#FFB020",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M21.3 34.5 L42.7 34.5", 1: [59.6, 7.3] },
  parts: { base: null, film: "base", reel: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "spin", pivot: [24, 24], turns: 0.5, duration: 420, sfx: "shutter", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
