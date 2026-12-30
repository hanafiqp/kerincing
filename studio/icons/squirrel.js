// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "squirrel", label: "Squirrel", group: "Wild animals", story: "Hides an acorn", color: "#D9713A", accent: "#A8482A",
  body: "creature", size: 0.4,
  glass: { front: ["body"], back: ["tail", "nut"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M20 42 C8 42 3 33 4.6 22 C6 11 13 4 20 5 C27 6 28 13.6 23.4 16.6 C19 19.4 18 23 21 28 C24 33 24 39 20 42 Z" fill="#803a2c" transform="translate(0 1.6)"/>
    <path d="M20 42 C8 42 3 33 4.6 22 C6 11 13 4 20 5 C27 6 28 13.6 23.4 16.6 C19 19.4 18 23 21 28 C24 33 24 39 20 42 Z" fill="#A8482A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M27.4 11 L29.6 5.6 L33.4 9.6 C39 9.4 44 13 43.6 17.4 C43 21 39 21.6 36 22 C39 27 39 33 37 37 L40.4 40.4 A2.4 2.4 0 0 1 38.6 44.4 H23 C17.6 44 18.4 35 21.6 29.4 C24.4 24.6 26 22 25.6 17.6 C25.4 15 26 12.6 27.4 11 Z" fill="#a55937" transform="translate(0 1.6)"/>
    <path d="M27.4 11 L29.6 5.6 L33.4 9.6 C39 9.4 44 13 43.6 17.4 C43 21 39 21.6 36 22 C39 27 39 33 37 37 L40.4 40.4 A2.4 2.4 0 0 1 38.6 44.4 H23 C17.6 44 18.4 35 21.6 29.4 C24.4 24.6 26 22 25.6 17.6 C25.4 15 26 12.6 27.4 11 Z" fill="#D9713A"/>
    <circle cx="36" cy="14.6" r="1.8" fill="#a55937"/>
    </g>
    <g data-part="nut">
    <path class="sh" d="M38 28 A3.6 3.6 0 1 0 45.2 28 A3.6 3.6 0 1 0 38 28 Z" fill="#803a2c" transform="translate(0 1.6)"/>
    <path d="M38 28 A3.6 3.6 0 1 0 45.2 28 A3.6 3.6 0 1 0 38 28 Z" fill="#A8482A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M20 42 C8 42 3 33 4.6 22 C6 11 13 4 20 5 C27 6 28 13.6 23.4 16.6 C19 19.4 18 23 21 28 C24 33 24 39 20 42 Z"/>
    <path d="M20 42 C8 42 3 33 4.6 22 C6 11 13 4 20 5 C27 6 28 13.6 23.4 16.6 C19 19.4 18 23 21 28 C24 33 24 39 20 42 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M27.4 11 L29.6 5.6 L33.4 9.6 C39 9.4 44 13 43.6 17.4 C43 21 39 21.6 36 22 C39 27 39 33 37 37 L40.4 40.4 A2.4 2.4 0 0 1 38.6 44.4 H23 C17.6 44 18.4 35 21.6 29.4 C24.4 24.6 26 22 25.6 17.6 C25.4 15 26 12.6 27.4 11 Z"/>
    <path d="M27.4 11 L29.6 5.6 L33.4 9.6 C39 9.4 44 13 43.6 17.4 C43 21 39 21.6 36 22 C39 27 39 33 37 37 L40.4 40.4 A2.4 2.4 0 0 1 38.6 44.4 H23 C17.6 44 18.4 35 21.6 29.4 C24.4 24.6 26 22 25.6 17.6 C25.4 15 26 12.6 27.4 11 Z"/>
    <circle class="ko" cx="36" cy="14.6" r="1.8"/>
    </g>
    <g data-part="nut">
    <path class="gap" d="M38 28 A3.6 3.6 0 1 0 45.2 28 A3.6 3.6 0 1 0 38 28 Z"/>
    <path d="M38 28 A3.6 3.6 0 1 0 45.2 28 A3.6 3.6 0 1 0 38 28 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M20 42 C8 42 3 33 4.6 22 C6 11 13 4 20 5 C27 6 28 13.6 23.4 16.6 C19 19.4 18 23 21 28 C24 33 24 39 20 42 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M27.4 11 L29.6 5.6 L33.4 9.6 C39 9.4 44 13 43.6 17.4 C43 21 39 21.6 36 22 C39 27 39 33 37 37 L40.4 40.4 A2.4 2.4 0 0 1 38.6 44.4 H23 C17.6 44 18.4 35 21.6 29.4 C24.4 24.6 26 22 25.6 17.6 C25.4 15 26 12.6 27.4 11 Z"/>
    <circle class="dot" cx="36" cy="14.6" r="1.53"/>
    </g>
    <g data-part="nut">
    <path class="s ac" d="M38 28 A3.6 3.6 0 1 0 45.2 28 A3.6 3.6 0 1 0 38 28 Z"/>
    </g>`,
  pen: { 0: [48.8, 7], 1: [63.2, 7.4] },
  parts: { tail: null, body: null, nut: null },
  motion: [
    { verb: "slide", part: "body", by: [1.4, -2], hold: 50, sfx: "chop" },
    { verb: "ring", part: "tail", pivot: [20, 42], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
