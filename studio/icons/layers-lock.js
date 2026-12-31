// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-lock", label: "Layers lock", group: "Lists & layers", story: "Sheets lift, lock snaps", color: "#10B981", accent: "#FFC83D", accent2: "#7FE0B8",
  body: "paper", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#D9D2BF" transform="translate(0 1.6)"/>
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#FFF8E8"/>
    <g data-part="middle">
    <path class="sh" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#4FBF92" transform="translate(0 1.6)"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#7FE0B8"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#0A8A60" transform="translate(0 1.6)"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#10B981"/>
    <path class="hl" d="M14 13 L22 9" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="gap" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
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
    <path class="s lt" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="s a2" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [46.4, 6.2], 2: [12.2, 6.2] },
  parts: { base: null, middle: "base", top: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "top" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
