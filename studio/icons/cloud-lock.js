// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-lock", label: "Cloud lock", group: "Cloud & servers", story: "Cloud drifts, lock snaps", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M17.67 29.75 V22.6 A5.93 5.93 0 0 1 29.53 22.6 V29.75 H26.4 V22.6 A2.8 2.8 0 0 0 20.8 22.6 V29.75 Z" fill="#d8ebfc"/>
    </g>
    <path d="M18.68 24.61 H28.52 A2.91 2.91 0 0 1 31.43 27.52 V33.33 A2.91 2.91 0 0 1 28.52 36.24 H18.68 A2.91 2.91 0 0 1 15.77 33.33 V27.52 A2.91 2.91 0 0 1 18.68 24.61 Z" fill="#d8ebfc"/>
    <path d="M21.81 30.31 A1.79 1.79 0 1 0 25.39 30.31 A1.79 1.79 0 1 0 21.81 30.31 Z" fill="#4DA6F2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M17.67 29.75 V22.6 A5.93 5.93 0 0 1 29.53 22.6 V29.75 H26.4 V22.6 A2.8 2.8 0 0 0 20.8 22.6 V29.75 Z"/>
    </g>
    <path class="ko" d="M18.68 24.61 H28.52 A2.91 2.91 0 0 1 31.43 27.52 V33.33 A2.91 2.91 0 0 1 28.52 36.24 H18.68 A2.91 2.91 0 0 1 15.77 33.33 V27.52 A2.91 2.91 0 0 1 18.68 24.61 Z"/>
    <path d="M21.7 30.31 A1.9 1.9 0 1 0 25.5 30.31 A1.9 1.9 0 1 0 21.7 30.31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M19.13 26.4 V22.6 A4.47 4.47 0 0 1 28.07 22.6 V26.4"/>
    </g>
    <path class="s lt" d="M18.68 24.61 H28.52 A2.91 2.91 0 0 1 31.43 27.52 V33.33 A2.91 2.91 0 0 1 28.52 36.24 H18.68 A2.91 2.91 0 0 1 15.77 33.33 V27.52 A2.91 2.91 0 0 1 18.68 24.61 Z"/>
    <circle class="dot" cx="23.6" cy="30.31" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud", shackle: "mark" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "slide", part: "shackle", by: [0, -3.354], hold: 320, sfx: "latch", delay: 150 },
  ],
};
