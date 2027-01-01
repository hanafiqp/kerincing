// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-header", label: "Sticky header", group: "UI parts", story: "Stays while you scroll", color: "#FF8A3D", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["bar"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10.4 3 H37.6 A5.4 5.4 0 0 1 43 8.4 V39.6 A5.4 5.4 0 0 1 37.6 45 H10.4 A5.4 5.4 0 0 1 5 39.6 V8.4 A5.4 5.4 0 0 1 10.4 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10.4 3 H37.6 A5.4 5.4 0 0 1 43 8.4 V39.6 A5.4 5.4 0 0 1 37.6 45 H10.4 A5.4 5.4 0 0 1 5 39.6 V8.4 A5.4 5.4 0 0 1 10.4 3 Z" fill="#4A90FF"/>
    <path d="M12 26 L36 26 M12 33 L36 33 M12 40 L25 40" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bar">
    <path class="sh" d="M6.6 6 H41.4 A4 4 0 0 1 45.4 10 V14 A4 4 0 0 1 41.4 18 H6.6 A4 4 0 0 1 2.6 14 V10 A4 4 0 0 1 6.6 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.6 6 H41.4 A4 4 0 0 1 45.4 10 V14 A4 4 0 0 1 41.4 18 H6.6 A4 4 0 0 1 2.6 14 V10 A4 4 0 0 1 6.6 6 Z" fill="#FF8A3D"/>
    <path d="M18 12 L36 12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="10" cy="12" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M10.4 3 H37.6 A5.4 5.4 0 0 1 43 8.4 V39.6 A5.4 5.4 0 0 1 37.6 45 H10.4 A5.4 5.4 0 0 1 5 39.6 V8.4 A5.4 5.4 0 0 1 10.4 3 Z"/>
    <path d="M10.4 3 H37.6 A5.4 5.4 0 0 1 43 8.4 V39.6 A5.4 5.4 0 0 1 37.6 45 H10.4 A5.4 5.4 0 0 1 5 39.6 V8.4 A5.4 5.4 0 0 1 10.4 3 Z"/>
    <path class="ko" d="M12 26.14 Q12 27.84 13.7 27.84 L34.3 27.84 Q36 27.84 36 26.14 L36 25.86 Q36 24.16 34.3 24.16 L13.7 24.16 Q12 24.16 12 25.86 Z"/>
    <path class="ko" d="M12 33.14 Q12 34.84 13.7 34.84 L34.3 34.84 Q36 34.84 36 33.14 L36 32.86 Q36 31.16 34.3 31.16 L13.7 31.16 Q12 31.16 12 32.86 Z"/>
    <path class="ko" d="M12 40.14 Q12 41.84 13.7 41.84 L23.3 41.84 Q25 41.84 25 40.14 L25 39.86 Q25 38.16 23.3 38.16 L13.7 38.16 Q12 38.16 12 39.86 Z"/>
    </g>
    <g data-part="bar">
    <path class="gap" d="M6.6 6 H41.4 A4 4 0 0 1 45.4 10 V14 A4 4 0 0 1 41.4 18 H6.6 A4 4 0 0 1 2.6 14 V10 A4 4 0 0 1 6.6 6 Z"/>
    <path d="M6.6 6 H41.4 A4 4 0 0 1 45.4 10 V14 A4 4 0 0 1 41.4 18 H6.6 A4 4 0 0 1 2.6 14 V10 A4 4 0 0 1 6.6 6 Z"/>
    <path class="ko" d="M18 12.14 Q18 13.84 19.7 13.84 L34.3 13.84 Q36 13.84 36 12.14 L36 11.86 Q36 10.16 34.3 10.16 L19.7 10.16 Q18 10.16 18 11.86 Z"/>
    <circle class="ko" cx="10" cy="12" r="2.2"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s ac" d="M10.4 3 H37.6 A5.4 5.4 0 0 1 43 8.4 V39.6 A5.4 5.4 0 0 1 37.6 45 H10.4 A5.4 5.4 0 0 1 5 39.6 V8.4 A5.4 5.4 0 0 1 10.4 3 Z"/>
    <path d="M12 26 L36 26 M12 33 L36 33 M12 40 L25 40"/>
    </g>
    <g data-part="bar">
    <path class="s" d="M6.6 6 H41.4 A4 4 0 0 1 45.4 10 V14 A4 4 0 0 1 41.4 18 H6.6 A4 4 0 0 1 2.6 14 V10 A4 4 0 0 1 6.6 6 Z"/>
    <path d="M18 12 L36 12"/>
    <circle class="dot" cx="10" cy="12" r="1.87"/>
    </g>`,
  pen: { 0: [53, 7.4] },
  parts: { page: null, bar: null },
  motion: [
    { verb: "press", part: "bar", depth: 1.6, sfx: "latch" },
  ],
};
