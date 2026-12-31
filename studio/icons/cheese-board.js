// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cheese-board", label: "Cheese board", group: "More food", story: "A little of everything", color: "#FFBE2E", accent: "#A9683A",
  body: "wood", size: 0.8,
  glass: { front: ["board"], back: [], top: ["cheese"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M4 14 H33 A9 9 0 0 1 42 23 V34 A5 5 0 0 1 37 39 H9 A5 5 0 0 1 4 34 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M4 14 H33 A9 9 0 0 1 42 23 V34 A5 5 0 0 1 37 39 H9 A5 5 0 0 1 4 34 Z" fill="#A9683A"/>
    <path class="sh" d="M41 20 H43.4 A2 2 0 0 1 45.4 22 V27 A2 2 0 0 1 43.4 29 H41 A2 2 0 0 1 39 27 V22 A2 2 0 0 1 41 20 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M41 20 H43.4 A2 2 0 0 1 45.4 22 V27 A2 2 0 0 1 43.4 29 H41 A2 2 0 0 1 39 27 V22 A2 2 0 0 1 41 20 Z" fill="#A9683A"/>
    </g>
    <g data-part="cheese">
    <path class="sh" d="M8 28 L24 18 V32 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 28 L24 18 V32 H8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M27 27 A5 5 0 1 0 37 27 A5 5 0 1 0 27 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 27 A5 5 0 1 0 37 27 A5 5 0 1 0 27 27 Z" fill="#FFBE2E"/>
    <circle cx="18" cy="27" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M4 14 H33 A9 9 0 0 1 42 23 V34 A5 5 0 0 1 37 39 H9 A5 5 0 0 1 4 34 Z"/>
    <path d="M4 14 H33 A9 9 0 0 1 42 23 V34 A5 5 0 0 1 37 39 H9 A5 5 0 0 1 4 34 Z"/>
    <path class="gap" d="M41 20 H43.4 A2 2 0 0 1 45.4 22 V27 A2 2 0 0 1 43.4 29 H41 A2 2 0 0 1 39 27 V22 A2 2 0 0 1 41 20 Z"/>
    <path d="M41 20 H43.4 A2 2 0 0 1 45.4 22 V27 A2 2 0 0 1 43.4 29 H41 A2 2 0 0 1 39 27 V22 A2 2 0 0 1 41 20 Z"/>
    </g>
    <g data-part="cheese">
    <path class="gap" d="M8 28 L24 18 V32 H8 Z"/>
    <path d="M8 28 L24 18 V32 H8 Z"/>
    <path class="gap" d="M27 27 A5 5 0 1 0 37 27 A5 5 0 1 0 27 27 Z"/>
    <path d="M27 27 A5 5 0 1 0 37 27 A5 5 0 1 0 27 27 Z"/>
    <circle class="ko" cx="18" cy="27" r="1.7"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s ac" d="M4 14 H33 A9 9 0 0 1 42 23 V34 A5 5 0 0 1 37 39 H9 A5 5 0 0 1 4 34 Z"/>
    <path class="s ac" d="M41 20 H43.4 A2 2 0 0 1 45.4 22 V27 A2 2 0 0 1 43.4 29 H41 A2 2 0 0 1 39 27 V22 A2 2 0 0 1 41 20 Z"/>
    </g>
    <g data-part="cheese">
    <path class="s" d="M8 28 L24 18 V32 H8 Z"/>
    <path class="s" d="M27 27 A5 5 0 1 0 37 27 A5 5 0 1 0 27 27 Z"/>
    <circle class="dot" cx="18" cy="27" r="1.44"/>
    </g>`,
  pen: { 0: [25.4, 7.4] },
  parts: { board: null, cheese: null },
  motion: [
    { verb: "press", part: "cheese", depth: 2, sfx: "chop" },
  ],
};
