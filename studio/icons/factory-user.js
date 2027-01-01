// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "factory-user", label: "Factory user", group: "Building actions", story: "Steam goes up, face nods", color: "#F07A3A", accent: "#20C997",
  body: "stone", size: 8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M35.5 11 H39.5 A1.5 1.5 0 0 1 41 12.5 V44 H34 V12.5 A1.5 1.5 0 0 1 35.5 11 Z" fill="#C8571C" transform="translate(0 1.2)"/>
    <path d="M35.5 11 H39.5 A1.5 1.5 0 0 1 41 12.5 V44 H34 V12.5 A1.5 1.5 0 0 1 35.5 11 Z" fill="#D9622A"/>
    <rect class="dt" x="34" y="14" width="7" height="2" fill="#FFE3CF" opacity=".7"/>
    <path class="sh" d="M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z" fill="#C8571C" transform="translate(0 1.4)"/>
    <path d="M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z" fill="#F07A3A"/>
    <rect x="8.5" y="30.5" width="25" height="6.5" rx="1.8" fill="#FFE3CF"/>
    <path class="dt" d="M16.8 30.5 V37 M25.2 30.5 V37" stroke="#F07A3A" stroke-width="1.4"/>
    <g data-part="smoke" opacity="0">
    <ellipse data-part="puff" cx="38" cy="7.4" rx="4.6" ry="2.9" fill="#E9EDF3"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M35.5 11 H39.5 A1.5 1.5 0 0 1 41 12.5 V44 H34 V12.5 A1.5 1.5 0 0 1 35.5 11 Z"/>
    <path class="gap" d="M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z"/>
    <path d="M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z"/>
    <rect class="ko" x="8.5" y="30.5" width="25" height="6.5" rx="1.8"/>
    <g data-part="smoke" opacity="0">
    <ellipse data-part="puff" cx="38" cy="7.4" rx="4.6" ry="2.9"/>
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
    <path class="s" d="M35.5 11 H39.5 A1.5 1.5 0 0 1 41 12.5 V44 H34 V12.5 A1.5 1.5 0 0 1 35.5 11 Z"/>
    <path class="s" d="M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z"/>
    <rect class="s lt" x="8.5" y="30.5" width="25" height="6.5" rx="1.8"/>
    <g data-part="smoke" opacity="0">
    <ellipse data-part="puff" class="s lt" cx="38" cy="7.4" rx="4.6" ry="2.9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: "M37.5 12.3 L37.5 42.7", 1: [39.8, 7.4], 2: "M9.8 33.75 L32.2 33.75", 3: "M41.2 6.82 L39.6 7.11 Q38 7.4 36.4 7.11 L34.8 6.82" },
  parts: { base: null, smoke: "base", puff: "smoke", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "steam", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
