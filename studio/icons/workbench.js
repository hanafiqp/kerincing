// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "workbench", label: "Workbench", group: "More tools", story: "Holds steady", color: "#C98A3A", accent: "#7C8DB5",
  body: "wood", size: 5,
  glass: { front: ["bench"], back: ["vise"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="vise">
    <path class="sh" d="M10 5 H14 A2 2 0 0 1 16 7 V15 A2 2 0 0 1 14 17 H10 A2 2 0 0 1 8 15 V7 A2 2 0 0 1 10 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 5 H14 A2 2 0 0 1 16 7 V15 A2 2 0 0 1 14 17 H10 A2 2 0 0 1 8 15 V7 A2 2 0 0 1 10 5 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22 5 H26 A2 2 0 0 1 28 7 V15 A2 2 0 0 1 26 17 H22 A2 2 0 0 1 20 15 V7 A2 2 0 0 1 22 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 5 H26 A2 2 0 0 1 28 7 V15 A2 2 0 0 1 26 17 H22 A2 2 0 0 1 20 15 V7 A2 2 0 0 1 22 5 Z" fill="#7C8DB5"/>
    <path class="sh" d="M26 13.2 A2.2 2.2 0 0 1 26 8.8 L38 8.8 A2.2 2.2 0 0 1 38 13.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M26 13.2 A2.2 2.2 0 0 1 26 8.8 L38 8.8 A2.2 2.2 0 0 1 38 13.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bench">
    <path class="sh" d="M5.8 16 H42.2 A2.4 2.4 0 0 1 44.6 18.4 V22 A2.4 2.4 0 0 1 42.2 24.4 H5.8 A2.4 2.4 0 0 1 3.4 22 V18.4 A2.4 2.4 0 0 1 5.8 16 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.8 16 H42.2 A2.4 2.4 0 0 1 44.6 18.4 V22 A2.4 2.4 0 0 1 42.2 24.4 H5.8 A2.4 2.4 0 0 1 3.4 22 V18.4 A2.4 2.4 0 0 1 5.8 16 Z" fill="#C98A3A"/>
    <path class="sh" d="M8.8 23 H12.2 A1.8 1.8 0 0 1 14 24.8 V42.2 A1.8 1.8 0 0 1 12.2 44 H8.8 A1.8 1.8 0 0 1 7 42.2 V24.8 A1.8 1.8 0 0 1 8.8 23 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8.8 23 H12.2 A1.8 1.8 0 0 1 14 24.8 V42.2 A1.8 1.8 0 0 1 12.2 44 H8.8 A1.8 1.8 0 0 1 7 42.2 V24.8 A1.8 1.8 0 0 1 8.8 23 Z" fill="#C98A3A"/>
    <path class="sh" d="M35.8 23 H39.2 A1.8 1.8 0 0 1 41 24.8 V42.2 A1.8 1.8 0 0 1 39.2 44 H35.8 A1.8 1.8 0 0 1 34 42.2 V24.8 A1.8 1.8 0 0 1 35.8 23 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M35.8 23 H39.2 A1.8 1.8 0 0 1 41 24.8 V42.2 A1.8 1.8 0 0 1 39.2 44 H35.8 A1.8 1.8 0 0 1 34 42.2 V24.8 A1.8 1.8 0 0 1 35.8 23 Z" fill="#C98A3A"/>
    <path class="sh" d="M13.4 32 H34.6 A1.4 1.4 0 0 1 36 33.4 V36 A1.4 1.4 0 0 1 34.6 37.4 H13.4 A1.4 1.4 0 0 1 12 36 V33.4 A1.4 1.4 0 0 1 13.4 32 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M13.4 32 H34.6 A1.4 1.4 0 0 1 36 33.4 V36 A1.4 1.4 0 0 1 34.6 37.4 H13.4 A1.4 1.4 0 0 1 12 36 V33.4 A1.4 1.4 0 0 1 13.4 32 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="vise">
    <path class="gap" d="M10 5 H14 A2 2 0 0 1 16 7 V15 A2 2 0 0 1 14 17 H10 A2 2 0 0 1 8 15 V7 A2 2 0 0 1 10 5 Z"/>
    <path d="M10 5 H14 A2 2 0 0 1 16 7 V15 A2 2 0 0 1 14 17 H10 A2 2 0 0 1 8 15 V7 A2 2 0 0 1 10 5 Z"/>
    <path class="gap" d="M22 5 H26 A2 2 0 0 1 28 7 V15 A2 2 0 0 1 26 17 H22 A2 2 0 0 1 20 15 V7 A2 2 0 0 1 22 5 Z"/>
    <path d="M22 5 H26 A2 2 0 0 1 28 7 V15 A2 2 0 0 1 26 17 H22 A2 2 0 0 1 20 15 V7 A2 2 0 0 1 22 5 Z"/>
    <path class="gap" d="M26 13.2 A2.2 2.2 0 0 1 26 8.8 L38 8.8 A2.2 2.2 0 0 1 38 13.2 Z"/>
    <path d="M26 13.2 A2.2 2.2 0 0 1 26 8.8 L38 8.8 A2.2 2.2 0 0 1 38 13.2 Z"/>
    </g>
    <g data-part="bench">
    <path class="gap" d="M5.8 16 H42.2 A2.4 2.4 0 0 1 44.6 18.4 V22 A2.4 2.4 0 0 1 42.2 24.4 H5.8 A2.4 2.4 0 0 1 3.4 22 V18.4 A2.4 2.4 0 0 1 5.8 16 Z"/>
    <path d="M5.8 16 H42.2 A2.4 2.4 0 0 1 44.6 18.4 V22 A2.4 2.4 0 0 1 42.2 24.4 H5.8 A2.4 2.4 0 0 1 3.4 22 V18.4 A2.4 2.4 0 0 1 5.8 16 Z"/>
    <path class="gap" d="M8.8 23 H12.2 A1.8 1.8 0 0 1 14 24.8 V42.2 A1.8 1.8 0 0 1 12.2 44 H8.8 A1.8 1.8 0 0 1 7 42.2 V24.8 A1.8 1.8 0 0 1 8.8 23 Z"/>
    <path d="M8.8 23 H12.2 A1.8 1.8 0 0 1 14 24.8 V42.2 A1.8 1.8 0 0 1 12.2 44 H8.8 A1.8 1.8 0 0 1 7 42.2 V24.8 A1.8 1.8 0 0 1 8.8 23 Z"/>
    <path class="gap" d="M35.8 23 H39.2 A1.8 1.8 0 0 1 41 24.8 V42.2 A1.8 1.8 0 0 1 39.2 44 H35.8 A1.8 1.8 0 0 1 34 42.2 V24.8 A1.8 1.8 0 0 1 35.8 23 Z"/>
    <path d="M35.8 23 H39.2 A1.8 1.8 0 0 1 41 24.8 V42.2 A1.8 1.8 0 0 1 39.2 44 H35.8 A1.8 1.8 0 0 1 34 42.2 V24.8 A1.8 1.8 0 0 1 35.8 23 Z"/>
    <path class="gap" d="M13.4 32 H34.6 A1.4 1.4 0 0 1 36 33.4 V36 A1.4 1.4 0 0 1 34.6 37.4 H13.4 A1.4 1.4 0 0 1 12 36 V33.4 A1.4 1.4 0 0 1 13.4 32 Z"/>
    <path d="M13.4 32 H34.6 A1.4 1.4 0 0 1 36 33.4 V36 A1.4 1.4 0 0 1 34.6 37.4 H13.4 A1.4 1.4 0 0 1 12 36 V33.4 A1.4 1.4 0 0 1 13.4 32 Z"/>
    </g>`,
  line: `
    <g data-part="vise">
    <path class="s ac" d="M10 5 H14 A2 2 0 0 1 16 7 V15 A2 2 0 0 1 14 17 H10 A2 2 0 0 1 8 15 V7 A2 2 0 0 1 10 5 Z"/>
    <path class="s ac" d="M22 5 H26 A2 2 0 0 1 28 7 V15 A2 2 0 0 1 26 17 H22 A2 2 0 0 1 20 15 V7 A2 2 0 0 1 22 5 Z"/>
    <path class="s ac" d="M26 13.2 A2.2 2.2 0 0 1 26 8.8 L38 8.8 A2.2 2.2 0 0 1 38 13.2 Z"/>
    </g>
    <g data-part="bench">
    <path class="s" d="M5.8 16 H42.2 A2.4 2.4 0 0 1 44.6 18.4 V22 A2.4 2.4 0 0 1 42.2 24.4 H5.8 A2.4 2.4 0 0 1 3.4 22 V18.4 A2.4 2.4 0 0 1 5.8 16 Z"/>
    <path class="s" d="M8.8 23 H12.2 A1.8 1.8 0 0 1 14 24.8 V42.2 A1.8 1.8 0 0 1 12.2 44 H8.8 A1.8 1.8 0 0 1 7 42.2 V24.8 A1.8 1.8 0 0 1 8.8 23 Z"/>
    <path class="s" d="M35.8 23 H39.2 A1.8 1.8 0 0 1 41 24.8 V42.2 A1.8 1.8 0 0 1 39.2 44 H35.8 A1.8 1.8 0 0 1 34 42.2 V24.8 A1.8 1.8 0 0 1 35.8 23 Z"/>
    <path class="s" d="M13.4 32 H34.6 A1.4 1.4 0 0 1 36 33.4 V36 A1.4 1.4 0 0 1 34.6 37.4 H13.4 A1.4 1.4 0 0 1 12 36 V33.4 A1.4 1.4 0 0 1 13.4 32 Z"/>
    </g>`,
  parts: { vise: null, bench: null },
  motion: [
    { verb: "slide", part: "vise", by: [-2, 0], hold: 50, sfx: "clink" },
  ],
};
