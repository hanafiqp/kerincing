// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cello", label: "Cello", group: "Music", story: "A long low note", color: "#B5673A", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["body"], back: ["bow", "neck"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bow">
    <path class="sh" d="M38.22 5.71 A1.8 1.8 0 0 1 41.78 6.29 L35.78 43.29 A1.8 1.8 0 0 1 32.22 42.71 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.22 5.71 A1.8 1.8 0 0 1 41.78 6.29 L35.78 43.29 A1.8 1.8 0 0 1 32.22 42.71 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="neck">
    <path class="sh" d="M18.6 2.6 H21.4 A1.6 1.6 0 0 1 23 4.2 V21 A1.6 1.6 0 0 1 21.4 22.6 H18.6 A1.6 1.6 0 0 1 17 21 V4.2 A1.6 1.6 0 0 1 18.6 2.6 Z" fill="#563426" transform="translate(0 1.6)"/>
    <path d="M18.6 2.6 H21.4 A1.6 1.6 0 0 1 23 4.2 V21 A1.6 1.6 0 0 1 21.4 22.6 H18.6 A1.6 1.6 0 0 1 17 21 V4.2 A1.6 1.6 0 0 1 18.6 2.6 Z" fill="#6E3F22"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M20 15 C27 15 29.4 19 28 23.4 C27 26 30.4 28 31 33 C31.6 40 27 44.4 20 44.4 C13 44.4 8.4 40 9 33 C9.6 28 13 26 12 23.4 C10.6 19 13 15 20 15 Z" fill="#8a5137" transform="translate(0 1.6)"/>
    <path d="M20 15 C27 15 29.4 19 28 23.4 C27 26 30.4 28 31 33 C31.6 40 27 44.4 20 44.4 C13 44.4 8.4 40 9 33 C9.6 28 13 26 12 23.4 C10.6 19 13 15 20 15 Z" fill="#B5673A"/>
    <path d="M15.6 28 L15.6 34 M24.4 28 L24.4 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bow">
    <path class="gap" d="M38.22 5.71 A1.8 1.8 0 0 1 41.78 6.29 L35.78 43.29 A1.8 1.8 0 0 1 32.22 42.71 Z"/>
    <path d="M38.22 5.71 A1.8 1.8 0 0 1 41.78 6.29 L35.78 43.29 A1.8 1.8 0 0 1 32.22 42.71 Z"/>
    </g>
    <g data-part="neck">
    <path class="gap" d="M18.6 2.6 H21.4 A1.6 1.6 0 0 1 23 4.2 V21 A1.6 1.6 0 0 1 21.4 22.6 H18.6 A1.6 1.6 0 0 1 17 21 V4.2 A1.6 1.6 0 0 1 18.6 2.6 Z"/>
    <path d="M18.6 2.6 H21.4 A1.6 1.6 0 0 1 23 4.2 V21 A1.6 1.6 0 0 1 21.4 22.6 H18.6 A1.6 1.6 0 0 1 17 21 V4.2 A1.6 1.6 0 0 1 18.6 2.6 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M20 15 C27 15 29.4 19 28 23.4 C27 26 30.4 28 31 33 C31.6 40 27 44.4 20 44.4 C13 44.4 8.4 40 9 33 C9.6 28 13 26 12 23.4 C10.6 19 13 15 20 15 Z"/>
    <path d="M20 15 C27 15 29.4 19 28 23.4 C27 26 30.4 28 31 33 C31.6 40 27 44.4 20 44.4 C13 44.4 8.4 40 9 33 C9.6 28 13 26 12 23.4 C10.6 19 13 15 20 15 Z"/>
    <path class="ko" d="M15.5 28 Q14.2 28 14.2 29.3 L14.2 32.7 Q14.2 34 15.5 34 L15.7 34 Q17 34 17 32.7 L17 29.3 Q17 28 15.7 28 Z"/>
    <path class="ko" d="M24.3 28 Q23 28 23 29.3 L23 32.7 Q23 34 24.3 34 L24.5 34 Q25.8 34 25.8 32.7 L25.8 29.3 Q25.8 28 24.5 28 Z"/>
    </g>`,
  line: `
    <g data-part="bow">
    <path class="s ac" d="M38.22 5.71 A1.8 1.8 0 0 1 41.78 6.29 L35.78 43.29 A1.8 1.8 0 0 1 32.22 42.71 Z"/>
    </g>
    <g data-part="neck">
    <path class="s ac" d="M18.6 2.6 H21.4 A1.6 1.6 0 0 1 23 4.2 V21 A1.6 1.6 0 0 1 21.4 22.6 H18.6 A1.6 1.6 0 0 1 17 21 V4.2 A1.6 1.6 0 0 1 18.6 2.6 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M20 15 C27 15 29.4 19 28 23.4 C27 26 30.4 28 31 33 C31.6 40 27 44.4 20 44.4 C13 44.4 8.4 40 9 33 C9.6 28 13 26 12 23.4 C10.6 19 13 15 20 15 Z"/>
    <path d="M15.6 28 L15.6 34 M24.4 28 L24.4 34"/>
    </g>`,
  pen: { 0: "M40.05 5.7 L33.95 43.3", 1: "M20 3.9 L20 21.3", 2: [12.8, 6.2] },
  parts: { bow: null, neck: null, body: null },
  motion: [
    { verb: "ring", part: "bow", pivot: [20, 30], amp: 9, cycles: 2, tone: "none", sfx: "bow" },
    { verb: "ring", part: "body", pivot: [20, 44], amp: 2, cycles: 2, tone: "none", sfx: "none" },
  ],
};
