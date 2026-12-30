// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-plus", label: "Video plus", group: "Basic devices", story: "Camera shuts, plus spins in", color: "#6366F1", accent: "#FFC83D",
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
    <path d="M31.1 35.45 A1.45 1.45 0 0 1 31.1 32.55 L38.9 32.55 A1.45 1.45 0 0 1 38.9 35.45 Z" fill="#fff"/>
    <path d="M33.55 30.1 A1.45 1.45 0 0 1 36.45 30.1 L36.45 37.9 A1.45 1.45 0 0 1 33.55 37.9 Z" fill="#fff"/>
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
    <path class="ko" d="M31.1 35.45 A1.45 1.45 0 0 1 31.1 32.55 L38.9 32.55 A1.45 1.45 0 0 1 38.9 35.45 Z"/>
    <path class="ko" d="M33.55 30.1 A1.45 1.45 0 0 1 36.45 30.1 L36.45 37.9 A1.45 1.45 0 0 1 33.55 37.9 Z"/>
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
    <path d="M31.1 34 L38.9 34 M35 30.1 L35 37.9"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch", sfx: "touch" },
    { verb: "spin", part: "mark", pivot: [35, 34], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
