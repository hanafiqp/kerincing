// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mole", label: "Mole", group: "Wild animals", story: "Made a hill in your lawn", color: "#7C8DB5", accent: "#FF5C93",
  body: "creature", size: 0.6,
  glass: { front: ["hands", "body"], back: [], top: ["nose", "hill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hands">
    <path class="sh" d="M3.6 30 A5 5 0 1 0 13.6 30 A5 5 0 1 0 3.6 30 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M3.6 30 A5 5 0 1 0 13.6 30 A5 5 0 1 0 3.6 30 Z" fill="#FF5C93"/>
    <path class="sh" d="M34.4 30 A5 5 0 1 0 44.4 30 A5 5 0 1 0 34.4 30 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M34.4 30 A5 5 0 1 0 44.4 30 A5 5 0 1 0 34.4 30 Z" fill="#FF5C93"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 6 C34 6 38 15 38 26 V36 H10 V26 C10 15 14 6 24 6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24 6 C34 6 38 15 38 26 V36 H10 V26 C10 15 14 6 24 6 Z" fill="#7C8DB5"/>
    <circle cx="18" cy="17" r="1.6" fill="#fff"/>
    <circle cx="30" cy="17" r="1.6" fill="#fff"/>
    </g>
    <g data-part="nose">
    <path class="sh" d="M19.4 23 A4.6 4.6 0 1 0 28.6 23 A4.6 4.6 0 1 0 19.4 23 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M19.4 23 A4.6 4.6 0 1 0 28.6 23 A4.6 4.6 0 1 0 19.4 23 Z" fill="#FF5C93"/>
    </g>
    <g data-part="hill">
    <path class="sh" d="M3 44.6 C5 35 13 32 24 32 C35 32 43 35 45 44.6 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 44.6 C5 35 13 32 24 32 C35 32 43 35 45 44.6 Z" fill="#A9683A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hands">
    <path class="gap" d="M3.6 30 A5 5 0 1 0 13.6 30 A5 5 0 1 0 3.6 30 Z"/>
    <path d="M3.6 30 A5 5 0 1 0 13.6 30 A5 5 0 1 0 3.6 30 Z"/>
    <path class="gap" d="M34.4 30 A5 5 0 1 0 44.4 30 A5 5 0 1 0 34.4 30 Z"/>
    <path d="M34.4 30 A5 5 0 1 0 44.4 30 A5 5 0 1 0 34.4 30 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 6 C34 6 38 15 38 26 V36 H10 V26 C10 15 14 6 24 6 Z"/>
    <path d="M24 6 C34 6 38 15 38 26 V36 H10 V26 C10 15 14 6 24 6 Z"/>
    <circle class="ko" cx="18" cy="17" r="1.6"/>
    <circle class="ko" cx="30" cy="17" r="1.6"/>
    </g>
    <g data-part="nose">
    <path class="gap" d="M19.4 23 A4.6 4.6 0 1 0 28.6 23 A4.6 4.6 0 1 0 19.4 23 Z"/>
    <path d="M19.4 23 A4.6 4.6 0 1 0 28.6 23 A4.6 4.6 0 1 0 19.4 23 Z"/>
    </g>
    <g data-part="hill">
    <path class="gap" d="M3 44.6 C5 35 13 32 24 32 C35 32 43 35 45 44.6 Z"/>
    <path d="M3 44.6 C5 35 13 32 24 32 C35 32 43 35 45 44.6 Z"/>
    </g>`,
  line: `
    <g data-part="hands">
    <path class="s ac" d="M3.6 30 A5 5 0 1 0 13.6 30 A5 5 0 1 0 3.6 30 Z"/>
    <path class="s ac" d="M34.4 30 A5 5 0 1 0 44.4 30 A5 5 0 1 0 34.4 30 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 6 C34 6 38 15 38 26 V36 H10 V26 C10 15 14 6 24 6 Z"/>
    <circle class="dot" cx="18" cy="17" r="1.36"/>
    <circle class="dot" cx="30" cy="17" r="1.36"/>
    </g>
    <g data-part="nose">
    <path class="s ac" d="M19.4 23 A4.6 4.6 0 1 0 28.6 23 A4.6 4.6 0 1 0 19.4 23 Z"/>
    </g>
    <g data-part="hill">
    <path class="s ac" d="M3 44.6 C5 35 13 32 24 32 C35 32 43 35 45 44.6 Z"/>
    </g>`,
  pen: { 2: [10.4, 7.2], 6: [27.8, 6.8] },
  parts: { hands: null, body: null, nose: null, hill: null },
  motion: [
    { verb: "slide", part: "body", by: [0, -4], hold: 50, sfx: "chop" },
    { verb: "slide", part: "nose", by: [0, -4], hold: 50, sfx: "none" },
    { verb: "slide", part: "hands", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
