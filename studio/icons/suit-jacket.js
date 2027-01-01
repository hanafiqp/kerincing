// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "suit-jacket", label: "Suit jacket", group: "Clothing", story: "Straightens the lapels", color: "#5B6BB5", accent: "#FF5263",
  body: "cloth", size: 0.7,
  glass: { front: ["suit"], back: ["tie"], filled: true },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="suit">
    <path class="sh" d="M15 4 L24 12 L33 4 L41 9 L44 40 A3 3 0 0 1 41 43.6 H7 A3 3 0 0 1 4 40 L7 9 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M15 4 L24 12 L33 4 L41 9 L44 40 A3 3 0 0 1 41 43.6 H7 A3 3 0 0 1 4 40 L7 9 Z" fill="#5B6BB5"/>
    <path d="M17.6 7 L24 12.6 L30.4 7 L24 29 Z" fill="#dbdeef"/>
    <path d="M24 29 L24 42" fill="none" stroke="#485492" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="29.6" cy="34" r="1.8" fill="#485492"/>
    </g>
    <g data-part="tie">
    <path class="sh" d="M22 12.4 H26 L28 23 L24 28 L20 23 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22 12.4 H26 L28 23 L24 28 L20 23 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="suit">
    <path class="gap" d="M15 4 L24 12 L33 4 L41 9 L44 40 A3 3 0 0 1 41 43.6 H7 A3 3 0 0 1 4 40 L7 9 Z"/>
    <path d="M15 4 L24 12 L33 4 L41 9 L44 40 A3 3 0 0 1 41 43.6 H7 A3 3 0 0 1 4 40 L7 9 Z"/>
    <path class="ko" d="M17.6 7 L24 12.6 L30.4 7 L24 29 Z"/>
    <path class="ko" d="M23.9 29 Q22.6 29 22.6 30.3 L22.6 40.7 Q22.6 42 23.9 42 L24.1 42 Q25.4 42 25.4 40.7 L25.4 30.3 Q25.4 29 24.1 29 Z"/>
    <circle class="ko" cx="29.6" cy="34" r="1.8"/>
    </g>
    <g data-part="tie">
    <path class="gap" d="M22 12.4 H26 L28 23 L24 28 L20 23 Z"/>
    <path d="M22 12.4 H26 L28 23 L24 28 L20 23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="suit">
    <path class="s" d="M15 4 L24 12 L33 4 L41 9 L44 40 A3 3 0 0 1 41 43.6 H7 A3 3 0 0 1 4 40 L7 9 Z"/>
    <path class="s lt" d="M17.6 7 L24 12.6 L30.4 7 L24 29 Z"/>
    <path d="M24 29 L24 42"/>
    <circle class="dot" cx="29.6" cy="34" r="1.53"/>
    </g>
    <g data-part="tie">
    <path class="s ac" d="M22 12.4 H26 L28 23 L24 28 L20 23 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { all: null, suit: "all", tie: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 5, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
