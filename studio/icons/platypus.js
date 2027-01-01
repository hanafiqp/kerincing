// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "platypus", label: "Platypus", group: "Wild animals", story: "Nobody believed it either", color: "#16B8C4", accent: "#A9683A",
  body: "creature", size: 1,
  glass: { front: ["bill", "feet"], back: ["tail", "body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tail">
    <path class="sh" d="M14 28 C7 26 3 31 3 36 C6 39 12 38 16 36 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M14 28 C7 26 3 31 3 36 C6 39 12 38 16 36 Z" fill="#A9683A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M12 30 C14 22 24 20 32 21 C38 21.6 41 26 40 31 C39 37 32 39 25 39 C17 39 11 36 12 30 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M12 30 C14 22 24 20 32 21 C38 21.6 41 26 40 31 C39 37 32 39 25 39 C17 39 11 36 12 30 Z" fill="#A9683A"/>
    <circle cx="33" cy="27" r="1.9" fill="#fff"/>
    </g>
    <g data-part="bill">
    <path class="sh" d="M37 27 C41 25 46 27 46 31 C46 35 40 36 35 34 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M37 27 C41 25 46 27 46 31 C46 35 40 36 35 34 Z" fill="#16B8C4"/>
    </g>
    <g data-part="feet">
    <path class="sh" d="M15.23 38.23 A2.5 2.5 0 0 1 18.77 41.77 L15.77 44.77 A2.5 2.5 0 0 1 12.23 41.23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15.23 38.23 A2.5 2.5 0 0 1 18.77 41.77 L15.77 44.77 A2.5 2.5 0 0 1 12.23 41.23 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.23 41.77 A2.5 2.5 0 0 1 31.77 38.23 L34.77 41.23 A2.5 2.5 0 0 1 31.23 44.77 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.23 41.77 A2.5 2.5 0 0 1 31.77 38.23 L34.77 41.23 A2.5 2.5 0 0 1 31.23 44.77 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tail">
    <path class="gap" d="M14 28 C7 26 3 31 3 36 C6 39 12 38 16 36 Z"/>
    <path d="M14 28 C7 26 3 31 3 36 C6 39 12 38 16 36 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M12 30 C14 22 24 20 32 21 C38 21.6 41 26 40 31 C39 37 32 39 25 39 C17 39 11 36 12 30 Z"/>
    <path d="M12 30 C14 22 24 20 32 21 C38 21.6 41 26 40 31 C39 37 32 39 25 39 C17 39 11 36 12 30 Z"/>
    <circle class="ko" cx="33" cy="27" r="1.9"/>
    </g>
    <g data-part="bill">
    <path class="gap" d="M37 27 C41 25 46 27 46 31 C46 35 40 36 35 34 Z"/>
    <path d="M37 27 C41 25 46 27 46 31 C46 35 40 36 35 34 Z"/>
    </g>
    <g data-part="feet">
    <path class="gap" d="M15.23 38.23 A2.5 2.5 0 0 1 18.77 41.77 L15.77 44.77 A2.5 2.5 0 0 1 12.23 41.23 Z"/>
    <path d="M15.23 38.23 A2.5 2.5 0 0 1 18.77 41.77 L15.77 44.77 A2.5 2.5 0 0 1 12.23 41.23 Z"/>
    <path class="gap" d="M28.23 41.77 A2.5 2.5 0 0 1 31.77 38.23 L34.77 41.23 A2.5 2.5 0 0 1 31.23 44.77 Z"/>
    <path d="M28.23 41.77 A2.5 2.5 0 0 1 31.77 38.23 L34.77 41.23 A2.5 2.5 0 0 1 31.23 44.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tail">
    <path class="s ac" d="M14 28 C7 26 3 31 3 36 C6 39 12 38 16 36 Z"/>
    </g>
    <g data-part="body">
    <path class="s ac" d="M12 30 C14 22 24 20 32 21 C38 21.6 41 26 40 31 C39 37 32 39 25 39 C17 39 11 36 12 30 Z"/>
    <circle class="dot" cx="33" cy="27" r="1.61"/>
    </g>
    <g data-part="bill">
    <path class="s" d="M37 27 C41 25 46 27 46 31 C46 35 40 36 35 34 Z"/>
    </g>
    <g data-part="feet">
    <path class="s" d="M15.23 38.23 A2.5 2.5 0 0 1 18.77 41.77 L15.77 44.77 A2.5 2.5 0 0 1 12.23 41.23 Z"/>
    <path class="s" d="M28.23 41.77 A2.5 2.5 0 0 1 31.77 38.23 L34.77 41.23 A2.5 2.5 0 0 1 31.23 44.77 Z"/>
    </g>
    </g>`,
  pen: { 0: "M4.4 32.71 L6.72 32.78 Q9.05 32.86 11.32 32.39 L13.83 31.88", 1: [21.2, 6.2], 4: "M17.71 39.29 L13.29 43.71", 5: "M29.29 39.29 L33.71 43.71" },
  parts: { all: null, tail: "all", body: "all", bill: "all", feet: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, 0], hold: 50, sfx: "water" },
  ],
};
