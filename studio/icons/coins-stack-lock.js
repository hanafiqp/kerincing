// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coins-stack-lock", label: "Coins stack lock", group: "Money states", story: "Coins stack, lock snaps", color: "#FFBE2E", accent: "#5B7CFF", accent2: "#FF8A3D",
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [27.2, 6.2], 1: [5, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
