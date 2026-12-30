// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-lock", label: "User lock", group: "Users", story: "Head turns, lock snaps", color: "#12B5CB", accent: "#FFC83D",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M31.1 37.6 V31.2 A5.3 5.3 0 0 1 41.7 31.2 V37.6 H38.9 V31.2 A2.5 2.5 0 0 0 33.9 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.1 37.6 V31.2 A5.3 5.3 0 0 1 41.7 31.2 V37.6 H38.9 V31.2 A2.5 2.5 0 0 0 33.9 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M32 33 H40.8 A2.6 2.6 0 0 1 43.4 35.6 V40.8 A2.6 2.6 0 0 1 40.8 43.4 H32 A2.6 2.6 0 0 1 29.4 40.8 V35.6 A2.6 2.6 0 0 1 32 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M32 33 H40.8 A2.6 2.6 0 0 1 43.4 35.6 V40.8 A2.6 2.6 0 0 1 40.8 43.4 H32 A2.6 2.6 0 0 1 29.4 40.8 V35.6 A2.6 2.6 0 0 1 32 33 Z" fill="#FFC83D"/>
    <path d="M34.8 38.1 A1.6 1.6 0 1 0 38 38.1 A1.6 1.6 0 1 0 34.8 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M31.1 37.6 V31.2 A5.3 5.3 0 0 1 41.7 31.2 V37.6 H38.9 V31.2 A2.5 2.5 0 0 0 33.9 31.2 V37.6 Z"/>
    <path d="M31.1 37.6 V31.2 A5.3 5.3 0 0 1 41.7 31.2 V37.6 H38.9 V31.2 A2.5 2.5 0 0 0 33.9 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M32 33 H40.8 A2.6 2.6 0 0 1 43.4 35.6 V40.8 A2.6 2.6 0 0 1 40.8 43.4 H32 A2.6 2.6 0 0 1 29.4 40.8 V35.6 A2.6 2.6 0 0 1 32 33 Z"/>
    <path d="M32 33 H40.8 A2.6 2.6 0 0 1 43.4 35.6 V40.8 A2.6 2.6 0 0 1 40.8 43.4 H32 A2.6 2.6 0 0 1 29.4 40.8 V35.6 A2.6 2.6 0 0 1 32 33 Z"/>
    <path class="ko" d="M34.7 38.1 A1.7 1.7 0 1 0 38.1 38.1 A1.7 1.7 0 1 0 34.7 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32.4 34.6 V31.2 A4 4 0 0 1 40.4 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M32 33 H40.8 A2.6 2.6 0 0 1 43.4 35.6 V40.8 A2.6 2.6 0 0 1 40.8 43.4 H32 A2.6 2.6 0 0 1 29.4 40.8 V35.6 A2.6 2.6 0 0 1 32 33 Z"/>
    <circle class="dot" cx="36.4" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [29.6, 6.3], 1: [29, 6.2] },
  parts: { body: null, head: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
