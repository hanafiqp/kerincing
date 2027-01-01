// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "van-user", label: "Van user", group: "Stock & transport actions", story: "Van starts, face nods", color: "#16B8C4", accent: "#FFC83D", accent2: "#7A88B8",
  body: "metal", size: 2.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M3.6 13 A4 4 0 0 1 7.6 9 H30 A5 5 0 0 1 34 11 L42.4 21 A5 5 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.6 13 A4 4 0 0 1 7.6 9 H30 A5 5 0 0 1 34 11 L42.4 21 A5 5 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#16B8C4"/>
    <path d="M27 13.6 H31 L37.6 21.6 H27 Z" fill="#cceff2"/>
    <path d="M8 25 L18 25" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#7A88B8"/>
    <circle cx="13" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#FFC83D"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="body">
    <path class="gap" d="M3.6 13 A4 4 0 0 1 7.6 9 H30 A5 5 0 0 1 34 11 L42.4 21 A5 5 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path d="M3.6 13 A4 4 0 0 1 7.6 9 H30 A5 5 0 0 1 34 11 L42.4 21 A5 5 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="ko" d="M27 13.6 H31 L37.6 21.6 H27 Z"/>
    <path class="ko" d="M8 25.1 Q8 26.4 9.3 26.4 L16.7 26.4 Q18 26.4 18 25.1 L18 24.9 Q18 23.6 16.7 23.6 L9.3 23.6 Q8 23.6 8 24.9 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="gap" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="ko" cx="13" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35" cy="37.4" r="1.9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="body">
    <path class="s" d="M3.6 13 A4 4 0 0 1 7.6 9 H30 A5 5 0 0 1 34 11 L42.4 21 A5 5 0 0 1 44.4 25 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="s lt" d="M27 13.6 H31 L37.6 21.6 H27 Z"/>
    <path d="M8 25 L18 25"/>
    </g>
    <g data-part="wheels">
    <path class="s a2" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="s a2" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="dot" cx="13" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35" cy="37.4" r="1.61"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { base: null, body: "base", wheels: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
