// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-lock", label: "Video lock", group: "Photo & film actions", story: "Camera shuts, lock snaps", color: "#6366F1", accent: "#FFC83D",
  body: "plastic", size: 0.9,
  glass: { front: ["mark"], back: ["lens", "body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lens">
    <path class="sh" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#6366F1"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#6366F1"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z" fill="#FFC83D"/>
    <path d="M33.4 37.5 A1.6 1.6 0 1 0 36.6 37.5 A1.6 1.6 0 1 0 33.4 37.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lens">
    <path class="gap" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z"/>
    <path d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z"/>
    </g>
    <path class="gap" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <path d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <path class="ko" d="M33.3 37.5 A1.7 1.7 0 1 0 36.7 37.5 A1.7 1.7 0 1 0 33.3 37.5 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31 34 V30.6 A4 4 0 0 1 39 30.6 V34"/>
    </g>
    <path class="s ac" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <circle class="dot" cx="35" cy="37.5" r="1.4"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
