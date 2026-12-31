// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "city-dome", label: "City dome", group: "Outdoors & workshop", story: "Light through the top", color: "#16B8C4", accent: "#FFBE2E",
  body: "stone", size: 7,
  glass: { front: ["hall"], back: ["dome"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="dome">
    <path class="sh" d="M9 25 A15 17 0 0 1 39 25 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 25 A15 17 0 0 1 39 25 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22 4 A2 2 0 0 1 26 4 L26 10 A2 2 0 0 1 22 10 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 4 A2 2 0 0 1 26 4 L26 10 A2 2 0 0 1 22 10 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="hall">
    <path class="sh" d="M7 28 H41 V39 H7 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7 28 H41 V39 H7 Z" fill="#16B8C4"/>
    <path class="sh" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z" fill="#16B8C4"/>
    <path class="sh" d="M6.8 23.4 H41.2 A1.8 1.8 0 0 1 43 25.2 V27 A1.8 1.8 0 0 1 41.2 28.8 H6.8 A1.8 1.8 0 0 1 5 27 V25.2 A1.8 1.8 0 0 1 6.8 23.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6.8 23.4 H41.2 A1.8 1.8 0 0 1 43 25.2 V27 A1.8 1.8 0 0 1 41.2 28.8 H6.8 A1.8 1.8 0 0 1 5 27 V25.2 A1.8 1.8 0 0 1 6.8 23.4 Z" fill="#16B8C4"/>
    <path d="M15 32 L15 36 M24 32 L24 36 M33 32 L33 36" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="dome">
    <path class="gap" d="M9 25 A15 17 0 0 1 39 25 Z"/>
    <path d="M9 25 A15 17 0 0 1 39 25 Z"/>
    <path class="gap" d="M22 4 A2 2 0 0 1 26 4 L26 10 A2 2 0 0 1 22 10 Z"/>
    <path d="M22 4 A2 2 0 0 1 26 4 L26 10 A2 2 0 0 1 22 10 Z"/>
    </g>
    <g data-part="hall">
    <path class="gap" d="M7 28 H41 V39 H7 Z"/>
    <path d="M7 28 H41 V39 H7 Z"/>
    <path class="gap" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    <path d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    <path class="gap" d="M6.8 23.4 H41.2 A1.8 1.8 0 0 1 43 25.2 V27 A1.8 1.8 0 0 1 41.2 28.8 H6.8 A1.8 1.8 0 0 1 5 27 V25.2 A1.8 1.8 0 0 1 6.8 23.4 Z"/>
    <path d="M6.8 23.4 H41.2 A1.8 1.8 0 0 1 43 25.2 V27 A1.8 1.8 0 0 1 41.2 28.8 H6.8 A1.8 1.8 0 0 1 5 27 V25.2 A1.8 1.8 0 0 1 6.8 23.4 Z"/>
    <path class="ko" d="M14.86 32 Q13.16 32 13.16 33.7 L13.16 34.3 Q13.16 36 14.86 36 L15.14 36 Q16.84 36 16.84 34.3 L16.84 33.7 Q16.84 32 15.14 32 Z"/>
    <path class="ko" d="M23.86 32 Q22.16 32 22.16 33.7 L22.16 34.3 Q22.16 36 23.86 36 L24.14 36 Q25.84 36 25.84 34.3 L25.84 33.7 Q25.84 32 24.14 32 Z"/>
    <path class="ko" d="M32.86 32 Q31.16 32 31.16 33.7 L31.16 34.3 Q31.16 36 32.86 36 L33.14 36 Q34.84 36 34.84 34.3 L34.84 33.7 Q34.84 32 33.14 32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="dome">
    <path class="s ac" d="M9 25 A15 17 0 0 1 39 25 Z"/>
    <path class="s ac" d="M22 4 A2 2 0 0 1 26 4 L26 10 A2 2 0 0 1 22 10 Z"/>
    </g>
    <g data-part="hall">
    <path class="s" d="M7 28 H41 V39 H7 Z"/>
    <path class="s" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    <path class="s" d="M6.8 23.4 H41.2 A1.8 1.8 0 0 1 43 25.2 V27 A1.8 1.8 0 0 1 41.2 28.8 H6.8 A1.8 1.8 0 0 1 5 27 V25.2 A1.8 1.8 0 0 1 6.8 23.4 Z"/>
    <path d="M15 32 L15 36 M24 32 L24 36 M33 32 L33 36"/>
    </g>
    </g>`,
  pen: { 0: [33.8, 6.2], 1: "M24 3.5 L24 10.5", 3: "M4.7 41.4 L43.3 41.4", 4: "M6.3 26.1 L41.7 26.1" },
  parts: { all: null, dome: "all", hall: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.6, sfx: "tram-bell" },
  ],
};
