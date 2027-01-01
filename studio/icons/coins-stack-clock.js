// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coins-stack-clock", label: "Coins stack clock", group: "Money states", story: "Coins stack, hands tick", color: "#FFBE2E", accent: "#B98CFF", accent2: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="left">
    <path class="sh" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#FF8A3D"/>
    <path class="sh" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#FFBE2E"/>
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
    <g data-part="left">
    <path class="gap" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="gap" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="gap" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="gap" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="gap" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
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
    <g data-part="left">
    <path class="s a2" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="s a2" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="s" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="s" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="s" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [27.2, 6.2], 1: [5, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
