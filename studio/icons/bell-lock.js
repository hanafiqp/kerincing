// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-lock", label: "Bell lock", group: "Alerts & status", story: "Bell swings, lock snaps", color: "#FFB020", accent: "#5B7CFF",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["bell", "clapper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z" fill="#c18724"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z" fill="#c18724"/>
    </g>
    <path class="sh" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#FFB020"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M31.3 15.4 V9 A5.3 5.3 0 0 1 41.9 9 V15.4 H39.1 V9 A2.5 2.5 0 0 0 34.1 9 V15.4 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.3 15.4 V9 A5.3 5.3 0 0 1 41.9 9 V15.4 H39.1 V9 A2.5 2.5 0 0 0 34.1 9 V15.4 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M32.2 10.8 H41 A2.6 2.6 0 0 1 43.6 13.4 V18.6 A2.6 2.6 0 0 1 41 21.2 H32.2 A2.6 2.6 0 0 1 29.6 18.6 V13.4 A2.6 2.6 0 0 1 32.2 10.8 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M32.2 10.8 H41 A2.6 2.6 0 0 1 43.6 13.4 V18.6 A2.6 2.6 0 0 1 41 21.2 H32.2 A2.6 2.6 0 0 1 29.6 18.6 V13.4 A2.6 2.6 0 0 1 32.2 10.8 Z" fill="#5B7CFF"/>
    <path d="M35 15.9 A1.6 1.6 0 1 0 38.2 15.9 A1.6 1.6 0 1 0 35 15.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z"/>
    </g>
    <path class="gap" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M31.3 15.4 V9 A5.3 5.3 0 0 1 41.9 9 V15.4 H39.1 V9 A2.5 2.5 0 0 0 34.1 9 V15.4 Z"/>
    <path d="M31.3 15.4 V9 A5.3 5.3 0 0 1 41.9 9 V15.4 H39.1 V9 A2.5 2.5 0 0 0 34.1 9 V15.4 Z"/>
    </g>
    <path class="gap" d="M32.2 10.8 H41 A2.6 2.6 0 0 1 43.6 13.4 V18.6 A2.6 2.6 0 0 1 41 21.2 H32.2 A2.6 2.6 0 0 1 29.6 18.6 V13.4 A2.6 2.6 0 0 1 32.2 10.8 Z"/>
    <path d="M32.2 10.8 H41 A2.6 2.6 0 0 1 43.6 13.4 V18.6 A2.6 2.6 0 0 1 41 21.2 H32.2 A2.6 2.6 0 0 1 29.6 18.6 V13.4 A2.6 2.6 0 0 1 32.2 10.8 Z"/>
    <path class="ko" d="M34.9 15.9 A1.7 1.7 0 1 0 38.3 15.9 A1.7 1.7 0 1 0 34.9 15.9 Z"/>
    </g>`,
  line: `
    <g data-part="bell">
    <path class="s" d="M17.6 8.4 A3 3 0 1 0 23.6 8.4 A3 3 0 1 0 17.6 8.4 Z"/>
    <g data-part="clapper">
    <path class="s" d="M17 40.2 A3.6 3.6 0 1 0 24.2 40.2 A3.6 3.6 0 1 0 17 40.2 Z"/>
    </g>
    <path class="s" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32.6 12.4 V9 A4 4 0 0 1 40.6 9 V12.4"/>
    </g>
    <path class="s ac" d="M32.2 10.8 H41 A2.6 2.6 0 0 1 43.6 13.4 V18.6 A2.6 2.6 0 0 1 41 21.2 H32.2 A2.6 2.6 0 0 1 29.6 18.6 V13.4 A2.6 2.6 0 0 1 32.2 10.8 Z"/>
    <circle class="dot" cx="36.6" cy="15.9" r="1.4"/>
    </g>`,
  pen: { 2: [9.2, 6.9] },
  parts: { bell: null, clapper: "bell", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
