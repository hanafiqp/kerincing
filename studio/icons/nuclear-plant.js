// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nuclear-plant", label: "Nuclear plant", group: "Energy", story: "Steam rises", color: "#FF8A3D", accent: "#B9C6E2",
  body: "stone", size: 9,
  glass: { front: ["towers"], back: ["steam", "hall"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="steam">
    <path class="sh" d="M14 15.4 A4.4 4.4 0 1 1 15.01 6.72 A5 5 0 0 1 24.91 6.07 A5 5 0 1 1 28 15 Z" fill="#8d98b4" transform="translate(0 1.6)"/>
    <path d="M14 15.4 A4.4 4.4 0 1 1 15.01 6.72 A5 5 0 0 1 24.91 6.07 A5 5 0 1 1 28 15 Z" fill="#B9C6E2"/>
    </g>
    <g data-part="towers">
    <path class="sh" d="M8 16 H27 C25 25 27 34 31 44.4 H4 C8 34 10 25 8 16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 16 H27 C25 25 27 34 31 44.4 H4 C8 34 10 25 8 16 Z" fill="#FF8A3D"/>
    <path d="M9.6 23 L25.4 23" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hall">
    <path class="sh" d="M34 27 H42.2 A2.4 2.4 0 0 1 44.6 29.4 V42 A2.4 2.4 0 0 1 42.2 44.4 H34 A2.4 2.4 0 0 1 31.6 42 V29.4 A2.4 2.4 0 0 1 34 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 27 H42.2 A2.4 2.4 0 0 1 44.6 29.4 V42 A2.4 2.4 0 0 1 42.2 44.4 H34 A2.4 2.4 0 0 1 31.6 42 V29.4 A2.4 2.4 0 0 1 34 27 Z" fill="#FFBE2E"/>
    <circle cx="38" cy="34" r="2" fill="#c1922f"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="steam">
    <path class="gap" d="M14 15.4 A4.4 4.4 0 1 1 15.01 6.72 A5 5 0 0 1 24.91 6.07 A5 5 0 1 1 28 15 Z"/>
    <path d="M14 15.4 A4.4 4.4 0 1 1 15.01 6.72 A5 5 0 0 1 24.91 6.07 A5 5 0 1 1 28 15 Z"/>
    </g>
    <g data-part="towers">
    <path class="gap" d="M8 16 H27 C25 25 27 34 31 44.4 H4 C8 34 10 25 8 16 Z"/>
    <path d="M8 16 H27 C25 25 27 34 31 44.4 H4 C8 34 10 25 8 16 Z"/>
    <path class="ko" d="M9.6 23.1 Q9.6 24.4 10.9 24.4 L24.1 24.4 Q25.4 24.4 25.4 23.1 L25.4 22.9 Q25.4 21.6 24.1 21.6 L10.9 21.6 Q9.6 21.6 9.6 22.9 Z"/>
    </g>
    <g data-part="hall">
    <path class="gap" d="M34 27 H42.2 A2.4 2.4 0 0 1 44.6 29.4 V42 A2.4 2.4 0 0 1 42.2 44.4 H34 A2.4 2.4 0 0 1 31.6 42 V29.4 A2.4 2.4 0 0 1 34 27 Z"/>
    <path d="M34 27 H42.2 A2.4 2.4 0 0 1 44.6 29.4 V42 A2.4 2.4 0 0 1 42.2 44.4 H34 A2.4 2.4 0 0 1 31.6 42 V29.4 A2.4 2.4 0 0 1 34 27 Z"/>
    <circle class="ko" cx="38" cy="34" r="2"/>
    </g>`,
  line: `
    <g data-part="steam">
    <path class="s ac" d="M14 15.4 A4.4 4.4 0 1 1 15.01 6.72 A5 5 0 0 1 24.91 6.07 A5 5 0 1 1 28 15 Z"/>
    </g>
    <g data-part="towers">
    <path class="s" d="M8 16 H27 C25 25 27 34 31 44.4 H4 C8 34 10 25 8 16 Z"/>
    <path d="M9.6 23 L25.4 23"/>
    </g>
    <g data-part="hall">
    <path class="s ac" d="M34 27 H42.2 A2.4 2.4 0 0 1 44.6 29.4 V42 A2.4 2.4 0 0 1 42.2 44.4 H34 A2.4 2.4 0 0 1 31.6 42 V29.4 A2.4 2.4 0 0 1 34 27 Z"/>
    <circle class="dot" cx="38" cy="34" r="1.7"/>
    </g>`,
  pen: { 1: [54.8, 7.2] },
  parts: { steam: null, towers: null, hall: null },
  motion: [
    { verb: "slide", part: "steam", by: [0, -3], hold: 200, sfx: "steam" },
    { verb: "press", part: "towers", depth: 1, sfx: "none" },
  ],
};
