// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "booking-grid", label: "Booking grid", group: "Hotel desk", story: "Who sleeps where", color: "#16B8C4", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["grid"], back: [], top: ["stays"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="grid">
    <path class="sh" d="M8 4 H40 A5 5 0 0 1 45 9 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V9 A5 5 0 0 1 8 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 A5 5 0 0 1 45 9 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V9 A5 5 0 0 1 8 4 Z" fill="#16B8C4"/>
    <path d="M4.4 13.6 L43.6 13.6 M14 5.4 L14 42.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stays">
    <path class="sh" d="M20 22.5 A2.5 2.5 0 0 1 20 17.5 L29 17.5 A2.5 2.5 0 0 1 29 22.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 22.5 A2.5 2.5 0 0 1 20 17.5 L29 17.5 A2.5 2.5 0 0 1 29 22.5 Z" fill="#FFBE2E"/>
    <path class="sh" d="M27 31.1 A2.5 2.5 0 0 1 27 26.1 L38.6 26.1 A2.5 2.5 0 0 1 38.6 31.1 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 31.1 A2.5 2.5 0 0 1 27 26.1 L38.6 26.1 A2.5 2.5 0 0 1 38.6 31.1 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20 39.5 A2.5 2.5 0 0 1 20 34.5 L25 34.5 A2.5 2.5 0 0 1 25 39.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 39.5 A2.5 2.5 0 0 1 20 34.5 L25 34.5 A2.5 2.5 0 0 1 25 39.5 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="grid">
    <path class="gap" d="M8 4 H40 A5 5 0 0 1 45 9 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V9 A5 5 0 0 1 8 4 Z"/>
    <path d="M8 4 H40 A5 5 0 0 1 45 9 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V9 A5 5 0 0 1 8 4 Z"/>
    <path class="ko" d="M4.4 13.7 Q4.4 15 5.7 15 L42.3 15 Q43.6 15 43.6 13.7 L43.6 13.5 Q43.6 12.2 42.3 12.2 L5.7 12.2 Q4.4 12.2 4.4 13.5 Z"/>
    <path class="ko" d="M13.9 5.4 Q12.6 5.4 12.6 6.7 L12.6 41.3 Q12.6 42.6 13.9 42.6 L14.1 42.6 Q15.4 42.6 15.4 41.3 L15.4 6.7 Q15.4 5.4 14.1 5.4 Z"/>
    </g>
    <g data-part="stays">
    <path class="gap" d="M20 22.5 A2.5 2.5 0 0 1 20 17.5 L29 17.5 A2.5 2.5 0 0 1 29 22.5 Z"/>
    <path d="M20 22.5 A2.5 2.5 0 0 1 20 17.5 L29 17.5 A2.5 2.5 0 0 1 29 22.5 Z"/>
    <path class="gap" d="M27 31.1 A2.5 2.5 0 0 1 27 26.1 L38.6 26.1 A2.5 2.5 0 0 1 38.6 31.1 Z"/>
    <path d="M27 31.1 A2.5 2.5 0 0 1 27 26.1 L38.6 26.1 A2.5 2.5 0 0 1 38.6 31.1 Z"/>
    <path class="gap" d="M20 39.5 A2.5 2.5 0 0 1 20 34.5 L25 34.5 A2.5 2.5 0 0 1 25 39.5 Z"/>
    <path d="M20 39.5 A2.5 2.5 0 0 1 20 34.5 L25 34.5 A2.5 2.5 0 0 1 25 39.5 Z"/>
    </g>`,
  line: `
    <g data-part="grid">
    <path class="s" d="M8 4 H40 A5 5 0 0 1 45 9 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V9 A5 5 0 0 1 8 4 Z"/>
    <path d="M4.4 13.6 L43.6 13.6 M14 5.4 L14 42.6"/>
    </g>
    <g data-part="stays">
    <path class="s ac" d="M20 22.5 A2.5 2.5 0 0 1 20 17.5 L29 17.5 A2.5 2.5 0 0 1 29 22.5 Z"/>
    <path class="s ac" d="M27 31.1 A2.5 2.5 0 0 1 27 26.1 L38.6 26.1 A2.5 2.5 0 0 1 38.6 31.1 Z"/>
    <path class="s ac" d="M20 39.5 A2.5 2.5 0 0 1 20 34.5 L25 34.5 A2.5 2.5 0 0 1 25 39.5 Z"/>
    </g>`,
  pen: { 0: [23, 7.4], 2: "M19 20 L30 20", 3: "M26 28.6 L39.6 28.6", 4: "M19 37 L26 37" },
  parts: { grid: null, stays: null },
  motion: [
    { verb: "slide", part: "stays", by: [2, 0], hold: 50, sfx: "rows" },
  ],
};
