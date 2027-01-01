// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-drop-clock", label: "Blood drop clock", group: "Care actions", story: "Drop falls, hands tick", color: "#EF4444", accent: "#B98CFF",
  body: "ui", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="drop">
    <path class="sh" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#C42B2B" transform="translate(0 1.6)"/>
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#EF4444"/>
    <path d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z" fill="#FFF6F6"/>
    <path class="hl" d="M15 30 A9 9 0 0 1 17.5 21.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>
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
    <g data-part="drop">
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="ko" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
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
    <g data-part="drop">
    <path class="s" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="s lt" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [9.8, 6.8], 1: "M24 25.38 L24 34.63 M19.38 30 L28.63 30" },
  parts: { base: null, drop: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "drip", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
