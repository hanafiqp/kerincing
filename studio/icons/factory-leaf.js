// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "factory-leaf", label: "Factory leaf", group: "Building actions", story: "Steam goes up, leaf flutters", color: "#F07A3A", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z" fill="#fff"/>
    <path d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z"/>
    <path class="ko" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z"/>
    <path d="M33.8 36.8 L31.6 39 M37 33.1 L34.3 36"/>
    </g>`,
  pen: { 0: "M37.5 12.3 L37.5 42.7", 1: [39.8, 7.4], 2: "M9.8 33.75 L32.2 33.75", 3: "M41.2 6.82 L39.6 7.11 Q38 7.4 36.4 7.11 L34.8 6.82" },
  parts: { base: null, smoke: "base", puff: "smoke", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "steam", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150 },
  ],
};
