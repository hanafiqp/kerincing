// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "courthouse", label: "Courthouse", group: "Buildings", story: "Order in the court", color: "#4A90FF", accent: "#FFBE2E",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M6 36.4 H42 A2 2 0 0 1 44 38.4 V42.4 A2 2 0 0 1 42 44.4 H6 A2 2 0 0 1 4 42.4 V38.4 A2 2 0 0 1 6 36.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 36.4 H42 A2 2 0 0 1 44 38.4 V42.4 A2 2 0 0 1 42 44.4 H6 A2 2 0 0 1 4 42.4 V38.4 A2 2 0 0 1 6 36.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M10 21 H13.6 A1 1 0 0 1 14.6 22 V34 A1 1 0 0 1 13.6 35 H10 A1 1 0 0 1 9 34 V22 A1 1 0 0 1 10 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 21 H13.6 A1 1 0 0 1 14.6 22 V34 A1 1 0 0 1 13.6 35 H10 A1 1 0 0 1 9 34 V22 A1 1 0 0 1 10 21 Z" fill="#4A90FF"/>
    <path class="sh" d="M22.2 21 H25.8 A1 1 0 0 1 26.8 22 V34 A1 1 0 0 1 25.8 35 H22.2 A1 1 0 0 1 21.2 34 V22 A1 1 0 0 1 22.2 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M22.2 21 H25.8 A1 1 0 0 1 26.8 22 V34 A1 1 0 0 1 25.8 35 H22.2 A1 1 0 0 1 21.2 34 V22 A1 1 0 0 1 22.2 21 Z" fill="#4A90FF"/>
    <path class="sh" d="M34.4 21 H38 A1 1 0 0 1 39 22 V34 A1 1 0 0 1 38 35 H34.4 A1 1 0 0 1 33.4 34 V22 A1 1 0 0 1 34.4 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M34.4 21 H38 A1 1 0 0 1 39 22 V34 A1 1 0 0 1 38 35 H34.4 A1 1 0 0 1 33.4 34 V22 A1 1 0 0 1 34.4 21 Z" fill="#4A90FF"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M4 19.6 A15.6 15.6 0 0 1 19 9 H29 A15.6 15.6 0 0 1 44 19.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 19.6 A15.6 15.6 0 0 1 19 9 H29 A15.6 15.6 0 0 1 44 19.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M26 8 A2 2 0 0 1 22 8 L22 3.4 A2 2 0 0 1 26 3.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26 8 A2 2 0 0 1 22 8 L22 3.4 A2 2 0 0 1 26 3.4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M6 36.4 H42 A2 2 0 0 1 44 38.4 V42.4 A2 2 0 0 1 42 44.4 H6 A2 2 0 0 1 4 42.4 V38.4 A2 2 0 0 1 6 36.4 Z"/>
    <path d="M6 36.4 H42 A2 2 0 0 1 44 38.4 V42.4 A2 2 0 0 1 42 44.4 H6 A2 2 0 0 1 4 42.4 V38.4 A2 2 0 0 1 6 36.4 Z"/>
    <path class="gap" d="M10 21 H13.6 A1 1 0 0 1 14.6 22 V34 A1 1 0 0 1 13.6 35 H10 A1 1 0 0 1 9 34 V22 A1 1 0 0 1 10 21 Z"/>
    <path d="M10 21 H13.6 A1 1 0 0 1 14.6 22 V34 A1 1 0 0 1 13.6 35 H10 A1 1 0 0 1 9 34 V22 A1 1 0 0 1 10 21 Z"/>
    <path class="gap" d="M22.2 21 H25.8 A1 1 0 0 1 26.8 22 V34 A1 1 0 0 1 25.8 35 H22.2 A1 1 0 0 1 21.2 34 V22 A1 1 0 0 1 22.2 21 Z"/>
    <path d="M22.2 21 H25.8 A1 1 0 0 1 26.8 22 V34 A1 1 0 0 1 25.8 35 H22.2 A1 1 0 0 1 21.2 34 V22 A1 1 0 0 1 22.2 21 Z"/>
    <path class="gap" d="M34.4 21 H38 A1 1 0 0 1 39 22 V34 A1 1 0 0 1 38 35 H34.4 A1 1 0 0 1 33.4 34 V22 A1 1 0 0 1 34.4 21 Z"/>
    <path d="M34.4 21 H38 A1 1 0 0 1 39 22 V34 A1 1 0 0 1 38 35 H34.4 A1 1 0 0 1 33.4 34 V22 A1 1 0 0 1 34.4 21 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M4 19.6 A15.6 15.6 0 0 1 19 9 H29 A15.6 15.6 0 0 1 44 19.6 Z"/>
    <path d="M4 19.6 A15.6 15.6 0 0 1 19 9 H29 A15.6 15.6 0 0 1 44 19.6 Z"/>
    <path class="gap" d="M26 8 A2 2 0 0 1 22 8 L22 3.4 A2 2 0 0 1 26 3.4 Z"/>
    <path d="M26 8 A2 2 0 0 1 22 8 L22 3.4 A2 2 0 0 1 26 3.4 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M6 36.4 H42 A2 2 0 0 1 44 38.4 V42.4 A2 2 0 0 1 42 44.4 H6 A2 2 0 0 1 4 42.4 V38.4 A2 2 0 0 1 6 36.4 Z"/>
    <path class="s" d="M10 21 H13.6 A1 1 0 0 1 14.6 22 V34 A1 1 0 0 1 13.6 35 H10 A1 1 0 0 1 9 34 V22 A1 1 0 0 1 10 21 Z"/>
    <path class="s" d="M22.2 21 H25.8 A1 1 0 0 1 26.8 22 V34 A1 1 0 0 1 25.8 35 H22.2 A1 1 0 0 1 21.2 34 V22 A1 1 0 0 1 22.2 21 Z"/>
    <path class="s" d="M34.4 21 H38 A1 1 0 0 1 39 22 V34 A1 1 0 0 1 38 35 H34.4 A1 1 0 0 1 33.4 34 V22 A1 1 0 0 1 34.4 21 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M4 19.6 A15.6 15.6 0 0 1 19 9 H29 A15.6 15.6 0 0 1 44 19.6 Z"/>
    <path class="s ac" d="M26 8 A2 2 0 0 1 22 8 L22 3.4 A2 2 0 0 1 26 3.4 Z"/>
    </g>`,
  pen: { 0: [48.2, 6.6], 1: "M11.8 22.3 L11.8 33.7", 2: "M24 22.3 L24 33.7", 3: "M36.2 22.3 L36.2 33.7", 4: [36.2, 6.5], 5: "M24 8.5 L24 2.9" },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "top", depth: 2.4, sfx: "chop" },
  ],
};
