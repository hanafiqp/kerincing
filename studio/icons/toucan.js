// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toucan", label: "Toucan", group: "More animals", story: "All beak", color: "#5B6BB5", accent: "#FF8A3D",
  body: "creature", size: 0.3,
  glass: { front: ["body"], back: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beak">
    <path class="sh" d="M22 9 C34 4 45 10 45 23 C40 18 33 18 24 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22 9 C34 4 45 10 45 23 C40 18 33 18 24 20 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M20 5 C27 5 30 11 29 19 C28 28 30 34 24 44 H14 C8 37 6 28 7 19 C8 10 13 5 20 5 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M20 5 C27 5 30 11 29 19 C28 28 30 34 24 44 H14 C8 37 6 28 7 19 C8 10 13 5 20 5 Z" fill="#5B6BB5"/>
    <path d="M20 13 C25 13 26 18 25 22 C24 28 18 28 15 24 C12 18 15 13 20 13 Z" fill="#dbdeef"/>
    <circle cx="18.6" cy="11" r="1.8" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beak">
    <path class="gap" d="M22 9 C34 4 45 10 45 23 C40 18 33 18 24 20 Z"/>
    <path d="M22 9 C34 4 45 10 45 23 C40 18 33 18 24 20 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M20 5 C27 5 30 11 29 19 C28 28 30 34 24 44 H14 C8 37 6 28 7 19 C8 10 13 5 20 5 Z"/>
    <path d="M20 5 C27 5 30 11 29 19 C28 28 30 34 24 44 H14 C8 37 6 28 7 19 C8 10 13 5 20 5 Z"/>
    <path class="ko" d="M20 13 C25 13 26 18 25 22 C24 28 18 28 15 24 C12 18 15 13 20 13 Z"/>
    <circle class="ko" cx="18.6" cy="11" r="1.8"/>
    </g>`,
  line: `
    <g data-part="beak">
    <path class="s ac" d="M22 9 C34 4 45 10 45 23 C40 18 33 18 24 20 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M20 5 C27 5 30 11 29 19 C28 28 30 34 24 44 H14 C8 37 6 28 7 19 C8 10 13 5 20 5 Z"/>
    <path class="s lt" d="M20 13 C25 13 26 18 25 22 C24 28 18 28 15 24 C12 18 15 13 20 13 Z"/>
    <circle class="dot" cx="18.6" cy="11" r="1.53"/>
    </g>`,
  pen: { 0: [17.6, 6.2], 1: [30.2, 7.1] },
  parts: { beak: null, body: null },
  motion: [
    { verb: "ring", part: "beak", pivot: [18, 40], amp: 8, cycles: 1, tone: "none", sfx: "click" },
    { verb: "ring", part: "body", pivot: [18, 40], amp: 8, cycles: 1, tone: "none", sfx: "none" },
  ],
};
