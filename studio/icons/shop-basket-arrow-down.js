// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shop-basket-arrow-down", label: "Shopping basket arrow down", group: "Checkout actions", story: "Basket swings, arrow darts", color: "#E5484D", accent: "#FFC83D", accent2: "#7BC74D",
  body: "plastic", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="apple">
    <path class="sh" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z" fill="#55A02E" transform="translate(0 1)"/>
    <path d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z" fill="#7BC74D"/>
    <path d="M22 14 C22.5 11.5 24 10.5 26 10.5 C25.6 12.4 24.4 13.6 22 14 Z" fill="#3E8A22"/>
    </g>
    <path class="sh" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z" fill="#B92D33" transform="translate(0 1.6)"/>
    <path d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z" fill="#E5484D"/>
    <path class="dt" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z" fill="#B92D33"/>
    <path d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z" fill="#B92D33"/>
    <rect class="hl" x="11" y="20.2" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="handle">
    <path d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z" fill="#E5484D"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="apple">
    <path class="gap" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    <path d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    </g>
    <path class="gap" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path class="ko" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z"/>
    <path class="gap" d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <path d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <g data-part="handle">
    <path class="gap" d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z"/>
    <path d="M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="apple">
    <path class="s a2" d="M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z"/>
    </g>
    <path class="s" d="M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z"/>
    <path d="M19 29 V37 M29 29 V37"/>
    <path class="s" d="M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z"/>
    <g data-part="handle">
    <path d="M14.7 20 V14 A4.3 4.3 0 0 1 19 9.7 H29 A4.3 4.3 0 0 1 33.3 14 V20"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 1: [83.6, 6.9], 3: "M7.3 21.75 L40.7 21.75", 5: [0.2, 6.2] },
  parts: { base: null, apple: "base", handle: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
