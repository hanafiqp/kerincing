// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "factory-lock", label: "Factory lock", group: "Building actions", story: "Steam goes up, lock snaps", color: "#F07A3A", accent: "#5B7CFF",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#5B7CFF"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: "M37.5 12.3 L37.5 42.7", 1: [39.8, 7.4], 2: "M9.8 33.75 L32.2 33.75", 3: "M41.2 6.82 L39.6 7.11 Q38 7.4 36.4 7.11 L34.8 6.82" },
  parts: { base: null, smoke: "base", puff: "smoke", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "steam", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
