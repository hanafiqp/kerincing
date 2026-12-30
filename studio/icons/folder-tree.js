// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-tree", label: "Folder tree", group: "Folders", story: "Folders hop down the branch", color: "#FFB431", accent: "#4C8DFF",
  body: "paper", size: 1,
  glass: { front: ["one", "two"], back: ["top", "stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stem">
    <path d="M11 17 V37.4 H26 M11 22 H26" fill="none" stroke="#c18a31" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M5.6 3 H9.4 A2.4 2.4 0 0 1 11.3 4 L12.4 5.6 H18.4 A2.6 2.6 0 0 1 21 8.2 V14.4 A2.6 2.6 0 0 1 18.4 17 H5.6 A2.6 2.6 0 0 1 3 14.4 V5.6 A2.6 2.6 0 0 1 5.6 3 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M5.6 3 H9.4 A2.4 2.4 0 0 1 11.3 4 L12.4 5.6 H18.4 A2.6 2.6 0 0 1 21 8.2 V14.4 A2.6 2.6 0 0 1 18.4 17 H5.6 A2.6 2.6 0 0 1 3 14.4 V5.6 A2.6 2.6 0 0 1 5.6 3 Z" fill="#FFB431"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M28.6 13 H32.4 A2.4 2.4 0 0 1 34.3 14 L35.4 15.6 H41.4 A2.6 2.6 0 0 1 44 18.2 V24.4 A2.6 2.6 0 0 1 41.4 27 H28.6 A2.6 2.6 0 0 1 26 24.4 V15.6 A2.6 2.6 0 0 1 28.6 13 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M28.6 13 H32.4 A2.4 2.4 0 0 1 34.3 14 L35.4 15.6 H41.4 A2.6 2.6 0 0 1 44 18.2 V24.4 A2.6 2.6 0 0 1 41.4 27 H28.6 A2.6 2.6 0 0 1 26 24.4 V15.6 A2.6 2.6 0 0 1 28.6 13 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="two">
    <path class="sh" d="M28.6 30 H32.4 A2.4 2.4 0 0 1 34.3 31 L35.4 32.6 H41.4 A2.6 2.6 0 0 1 44 35.2 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V32.6 A2.6 2.6 0 0 1 28.6 30 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M28.6 30 H32.4 A2.4 2.4 0 0 1 34.3 31 L35.4 32.6 H41.4 A2.6 2.6 0 0 1 44 35.2 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V32.6 A2.6 2.6 0 0 1 28.6 30 Z" fill="#4C8DFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stem">
    <path d="M9.5 15 H12.5 V20.5 H27 V23.5 H12.5 V35.9 H27 V38.9 H11 A1.5 1.5 0 0 1 9.5 37.4 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M5.6 3 H9.4 A2.4 2.4 0 0 1 11.3 4 L12.4 5.6 H18.4 A2.6 2.6 0 0 1 21 8.2 V14.4 A2.6 2.6 0 0 1 18.4 17 H5.6 A2.6 2.6 0 0 1 3 14.4 V5.6 A2.6 2.6 0 0 1 5.6 3 Z"/>
    <path d="M5.6 3 H9.4 A2.4 2.4 0 0 1 11.3 4 L12.4 5.6 H18.4 A2.6 2.6 0 0 1 21 8.2 V14.4 A2.6 2.6 0 0 1 18.4 17 H5.6 A2.6 2.6 0 0 1 3 14.4 V5.6 A2.6 2.6 0 0 1 5.6 3 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M28.6 13 H32.4 A2.4 2.4 0 0 1 34.3 14 L35.4 15.6 H41.4 A2.6 2.6 0 0 1 44 18.2 V24.4 A2.6 2.6 0 0 1 41.4 27 H28.6 A2.6 2.6 0 0 1 26 24.4 V15.6 A2.6 2.6 0 0 1 28.6 13 Z"/>
    <path d="M28.6 13 H32.4 A2.4 2.4 0 0 1 34.3 14 L35.4 15.6 H41.4 A2.6 2.6 0 0 1 44 18.2 V24.4 A2.6 2.6 0 0 1 41.4 27 H28.6 A2.6 2.6 0 0 1 26 24.4 V15.6 A2.6 2.6 0 0 1 28.6 13 Z"/>
    </g>
    <g data-part="two">
    <path class="gap" d="M28.6 30 H32.4 A2.4 2.4 0 0 1 34.3 31 L35.4 32.6 H41.4 A2.6 2.6 0 0 1 44 35.2 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V32.6 A2.6 2.6 0 0 1 28.6 30 Z"/>
    <path d="M28.6 30 H32.4 A2.4 2.4 0 0 1 34.3 31 L35.4 32.6 H41.4 A2.6 2.6 0 0 1 44 35.2 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V32.6 A2.6 2.6 0 0 1 28.6 30 Z"/>
    </g>`,
  line: `
    <g data-part="stem">
    <path d="M11 17 V37.4 H26 M11 22 H26"/>
    </g>
    <g data-part="top">
    <path class="s" d="M5.6 3 H9.4 A2.4 2.4 0 0 1 11.3 4 L12.4 5.6 H18.4 A2.6 2.6 0 0 1 21 8.2 V14.4 A2.6 2.6 0 0 1 18.4 17 H5.6 A2.6 2.6 0 0 1 3 14.4 V5.6 A2.6 2.6 0 0 1 5.6 3 Z"/>
    </g>
    <g data-part="one">
    <path class="s ac" d="M28.6 13 H32.4 A2.4 2.4 0 0 1 34.3 14 L35.4 15.6 H41.4 A2.6 2.6 0 0 1 44 18.2 V24.4 A2.6 2.6 0 0 1 41.4 27 H28.6 A2.6 2.6 0 0 1 26 24.4 V15.6 A2.6 2.6 0 0 1 28.6 13 Z"/>
    </g>
    <g data-part="two">
    <path class="s ac" d="M28.6 30 H32.4 A2.4 2.4 0 0 1 34.3 31 L35.4 32.6 H41.4 A2.6 2.6 0 0 1 44 35.2 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V32.6 A2.6 2.6 0 0 1 28.6 30 Z"/>
    </g>`,
  pen: { 1: [9.8, 5.6], 2: [9.8, 5.6] },
  parts: { stem: null, top: null, one: null, two: null },
  motion: [
    { verb: "pop", part: "top", scale: 1.12 },
    { verb: "slide", part: "one", by: [2.6, 0], hold: 30, delay: 140, sfx: "rustle" },
    { verb: "slide", part: "two", by: [2.6, 0], hold: 30, delay: 280, sfx: "rustle" },
  ],
};
