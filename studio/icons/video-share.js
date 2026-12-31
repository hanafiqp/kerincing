// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-share", label: "Video share", group: "Photo & film actions", story: "Camera shuts, share spreads", color: "#6366F1", accent: "#FFC83D",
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
    <path d="M37.9 31 Q37.5 30.23 36.73 30.63 L30.92 33.63 Q30.21 34 30.92 34.37 L36.73 37.37 Q37.5 37.77 37.9 37 L37.9 37 Q38.3 36.23 37.53 35.83 L34.7 34.37 Q33.99 34 34.7 33.63 L37.53 32.17 Q38.3 31.77 37.9 31 Z" fill="#fff"/>
    <path d="M36.35 31 A1.55 1.55 0 1 0 39.45 31 A1.55 1.55 0 1 0 36.35 31 Z" fill="#fff"/>
    <path d="M30.55 34 A1.55 1.55 0 1 0 33.65 34 A1.55 1.55 0 1 0 30.55 34 Z" fill="#fff"/>
    <path d="M36.35 37 A1.55 1.55 0 1 0 39.45 37 A1.55 1.55 0 1 0 36.35 37 Z" fill="#fff"/>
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
    <path class="ko" d="M37.9 31 Q37.5 30.23 36.73 30.63 L30.92 33.63 Q30.21 34 30.92 34.37 L36.73 37.37 Q37.5 37.77 37.9 37 L37.9 37 Q38.3 36.23 37.53 35.83 L34.7 34.37 Q33.99 34 34.7 33.63 L37.53 32.17 Q38.3 31.77 37.9 31 Z"/>
    <path class="ko" d="M36.35 31 A1.55 1.55 0 1 0 39.45 31 A1.55 1.55 0 1 0 36.35 31 Z"/>
    <path class="ko" d="M30.55 34 A1.55 1.55 0 1 0 33.65 34 A1.55 1.55 0 1 0 30.55 34 Z"/>
    <path class="ko" d="M36.35 37 A1.55 1.55 0 1 0 39.45 37 A1.55 1.55 0 1 0 36.35 37 Z"/>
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
    <path d="M37.9 31 L32.1 34 L37.9 37"/>
    <circle class="s lt" cx="37.9" cy="31" r="1.4"/>
    <circle class="s lt" cx="32.1" cy="34" r="1.4"/>
    <circle class="s lt" cx="37.9" cy="37" r="1.4"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
