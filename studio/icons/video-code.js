// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-code", label: "Video code", group: "Photo & film actions", story: "Camera shuts, brackets type", color: "#6366F1", accent: "#FFC83D",
  body: "plastic", size: 0.9,
  glass: { front: ["mark"], back: ["lens", "body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lens">
    <path class="sh" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#6366F1"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#6366F1"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#FFC83D"/>
    <path d="M32.06 30.09 A1.45 1.45 0 0 1 34.14 32.11 L31.34 35.01 A1.45 1.45 0 0 1 29.26 32.99 Z" fill="#fff"/>
    <path d="M29.26 35.01 A1.45 1.45 0 0 1 31.34 32.99 L34.14 35.89 A1.45 1.45 0 0 1 32.06 37.91 Z" fill="#fff"/>
    <path d="M35.86 32.11 A1.45 1.45 0 0 1 37.94 30.09 L40.74 32.99 A1.45 1.45 0 0 1 38.66 35.01 Z" fill="#fff"/>
    <path d="M38.66 32.99 A1.45 1.45 0 0 1 40.74 35.01 L37.94 37.91 A1.45 1.45 0 0 1 35.86 35.89 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lens">
    <path class="gap" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path class="ko" d="M32.06 30.09 A1.45 1.45 0 0 1 34.14 32.11 L31.34 35.01 A1.45 1.45 0 0 1 29.26 32.99 Z"/>
    <path class="ko" d="M29.26 35.01 A1.45 1.45 0 0 1 31.34 32.99 L34.14 35.89 A1.45 1.45 0 0 1 32.06 37.91 Z"/>
    <path class="ko" d="M35.86 32.11 A1.45 1.45 0 0 1 37.94 30.09 L40.74 32.99 A1.45 1.45 0 0 1 38.66 35.01 Z"/>
    <path class="ko" d="M38.66 32.99 A1.45 1.45 0 0 1 40.74 35.01 L37.94 37.91 A1.45 1.45 0 0 1 35.86 35.89 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35" cy="34" r="8.7"/>
    <path d="M33.1 31.1 L30.3 34 L33.1 36.9 M36.9 31.1 L39.7 34 L36.9 36.9"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
