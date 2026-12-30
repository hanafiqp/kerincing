// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-lock", label: "Folder lock", group: "Folders", story: "Folder tips open, lock snaps", color: "#FFB431", accent: "#5B7CFF",
  body: "paper", size: 1.2,
  glass: { front: ["mark"], back: ["back", "front"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#c18a31" transform="translate(0 0)"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#FFB431"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#FFB431"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.7 37.4 V31 A5.3 5.3 0 0 1 41.3 31 V37.4 H38.5 V31 A2.5 2.5 0 0 0 33.5 31 V37.4 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.7 37.4 V31 A5.3 5.3 0 0 1 41.3 31 V37.4 H38.5 V31 A2.5 2.5 0 0 0 33.5 31 V37.4 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.6 32.8 H40.4 A2.6 2.6 0 0 1 43 35.4 V40.6 A2.6 2.6 0 0 1 40.4 43.2 H31.6 A2.6 2.6 0 0 1 29 40.6 V35.4 A2.6 2.6 0 0 1 31.6 32.8 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.6 32.8 H40.4 A2.6 2.6 0 0 1 43 35.4 V40.6 A2.6 2.6 0 0 1 40.4 43.2 H31.6 A2.6 2.6 0 0 1 29 40.6 V35.4 A2.6 2.6 0 0 1 31.6 32.8 Z" fill="#5B7CFF"/>
    <path d="M34.4 37.9 A1.6 1.6 0 1 0 37.6 37.9 A1.6 1.6 0 1 0 34.4 37.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.7 37.4 V31 A5.3 5.3 0 0 1 41.3 31 V37.4 H38.5 V31 A2.5 2.5 0 0 0 33.5 31 V37.4 Z"/>
    <path d="M30.7 37.4 V31 A5.3 5.3 0 0 1 41.3 31 V37.4 H38.5 V31 A2.5 2.5 0 0 0 33.5 31 V37.4 Z"/>
    </g>
    <path class="gap" d="M31.6 32.8 H40.4 A2.6 2.6 0 0 1 43 35.4 V40.6 A2.6 2.6 0 0 1 40.4 43.2 H31.6 A2.6 2.6 0 0 1 29 40.6 V35.4 A2.6 2.6 0 0 1 31.6 32.8 Z"/>
    <path d="M31.6 32.8 H40.4 A2.6 2.6 0 0 1 43 35.4 V40.6 A2.6 2.6 0 0 1 40.4 43.2 H31.6 A2.6 2.6 0 0 1 29 40.6 V35.4 A2.6 2.6 0 0 1 31.6 32.8 Z"/>
    <path class="ko" d="M34.3 37.9 A1.7 1.7 0 1 0 37.7 37.9 A1.7 1.7 0 1 0 34.3 37.9 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32 34.4 V31 A4 4 0 0 1 40 31 V34.4"/>
    </g>
    <path class="s ac" d="M31.6 32.8 H40.4 A2.6 2.6 0 0 1 43 35.4 V40.6 A2.6 2.6 0 0 1 40.4 43.2 H31.6 A2.6 2.6 0 0 1 29 40.6 V35.4 A2.6 2.6 0 0 1 31.6 32.8 Z"/>
    <circle class="dot" cx="36" cy="37.9" r="1.4"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
