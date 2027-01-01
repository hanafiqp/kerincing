// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "factory-clock", label: "Factory clock", group: "Building actions", story: "Steam goes up, hands tick", color: "#F07A3A", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M37.5 12.3 L37.5 42.7", 1: [39.8, 7.4], 2: "M9.8 33.75 L32.2 33.75", 3: "M41.2 6.82 L39.6 7.11 Q38 7.4 36.4 7.11 L34.8 6.82", 4: [50, 6.2] },
  parts: { base: null, smoke: "base", puff: "smoke", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "steam", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
