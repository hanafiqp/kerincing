// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "business-plan", label: "Business plan", group: "Business papers", story: "It fits on one page", color: "#4A90FF", accent: "#FF8A3D",
  body: "paper", size: 0.5,
  glass: { front: ["page"], back: [], top: ["bars"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13.6 3 H34.4 A4.6 4.6 0 0 1 39 7.6 V40.4 A4.6 4.6 0 0 1 34.4 45 H13.6 A4.6 4.6 0 0 1 9 40.4 V7.6 A4.6 4.6 0 0 1 13.6 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13.6 3 H34.4 A4.6 4.6 0 0 1 39 7.6 V40.4 A4.6 4.6 0 0 1 34.4 45 H13.6 A4.6 4.6 0 0 1 9 40.4 V7.6 A4.6 4.6 0 0 1 13.6 3 Z" fill="#4A90FF"/>
    <path d="M16 36 L32 36" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bars">
    <path class="sh" d="M15.3 21 A2.3 2.3 0 0 1 19.9 21 L19.9 27 A2.3 2.3 0 0 1 15.3 27 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M15.3 21 A2.3 2.3 0 0 1 19.9 21 L19.9 27 A2.3 2.3 0 0 1 15.3 27 Z" fill="#fff"/>
    <path class="sh" d="M21.7 16.6 A2.3 2.3 0 0 1 26.3 16.6 L26.3 27 A2.3 2.3 0 0 1 21.7 27 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M21.7 16.6 A2.3 2.3 0 0 1 26.3 16.6 L26.3 27 A2.3 2.3 0 0 1 21.7 27 Z" fill="#fff"/>
    <path class="sh" d="M28.1 11 A2.3 2.3 0 0 1 32.7 11 L32.7 27 A2.3 2.3 0 0 1 28.1 27 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M28.1 11 A2.3 2.3 0 0 1 32.7 11 L32.7 27 A2.3 2.3 0 0 1 28.1 27 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M13.6 3 H34.4 A4.6 4.6 0 0 1 39 7.6 V40.4 A4.6 4.6 0 0 1 34.4 45 H13.6 A4.6 4.6 0 0 1 9 40.4 V7.6 A4.6 4.6 0 0 1 13.6 3 Z"/>
    <path d="M13.6 3 H34.4 A4.6 4.6 0 0 1 39 7.6 V40.4 A4.6 4.6 0 0 1 34.4 45 H13.6 A4.6 4.6 0 0 1 9 40.4 V7.6 A4.6 4.6 0 0 1 13.6 3 Z"/>
    <path class="ko" d="M16 36.14 Q16 37.84 17.7 37.84 L30.3 37.84 Q32 37.84 32 36.14 L32 35.86 Q32 34.16 30.3 34.16 L17.7 34.16 Q16 34.16 16 35.86 Z"/>
    </g>
    <g data-part="bars">
    <path class="gap" d="M15.3 21 A2.3 2.3 0 0 1 19.9 21 L19.9 27 A2.3 2.3 0 0 1 15.3 27 Z"/>
    <path d="M15.3 21 A2.3 2.3 0 0 1 19.9 21 L19.9 27 A2.3 2.3 0 0 1 15.3 27 Z"/>
    <path class="gap" d="M21.7 16.6 A2.3 2.3 0 0 1 26.3 16.6 L26.3 27 A2.3 2.3 0 0 1 21.7 27 Z"/>
    <path d="M21.7 16.6 A2.3 2.3 0 0 1 26.3 16.6 L26.3 27 A2.3 2.3 0 0 1 21.7 27 Z"/>
    <path class="gap" d="M28.1 11 A2.3 2.3 0 0 1 32.7 11 L32.7 27 A2.3 2.3 0 0 1 28.1 27 Z"/>
    <path d="M28.1 11 A2.3 2.3 0 0 1 32.7 11 L32.7 27 A2.3 2.3 0 0 1 28.1 27 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13.6 3 H34.4 A4.6 4.6 0 0 1 39 7.6 V40.4 A4.6 4.6 0 0 1 34.4 45 H13.6 A4.6 4.6 0 0 1 9 40.4 V7.6 A4.6 4.6 0 0 1 13.6 3 Z"/>
    <path d="M16 36 L32 36"/>
    </g>
    <g data-part="bars">
    <path class="s ac" d="M15.3 21 A2.3 2.3 0 0 1 19.9 21 L19.9 27 A2.3 2.3 0 0 1 15.3 27 Z"/>
    <path class="s ac" d="M21.7 16.6 A2.3 2.3 0 0 1 26.3 16.6 L26.3 27 A2.3 2.3 0 0 1 21.7 27 Z"/>
    <path class="s ac" d="M28.1 11 A2.3 2.3 0 0 1 32.7 11 L32.7 27 A2.3 2.3 0 0 1 28.1 27 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: "M17.6 20.2 L17.6 27.8", 3: "M24 15.8 L24 27.8", 4: "M30.4 10.2 L30.4 27.8" },
  parts: { page: null, bars: null },
  motion: [
    { verb: "pop", part: "bars", scale: 1.12, sfx: "count", origin: "50% 100%" },
  ],
};
