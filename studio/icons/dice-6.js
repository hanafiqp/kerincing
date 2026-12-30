// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dice-6", label: "Dice 6", group: "Dice & chess", story: "Rolls and lands on 6", color: "#9B6BFF",
  body: "wood", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="die">
    <path class="sh" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z" fill="#9B6BFF"/>
    <path d="M9.8 13.6 A3.8 3.8 0 1 0 17.4 13.6 A3.8 3.8 0 1 0 9.8 13.6 Z" fill="#fff"/>
    <path d="M30.6 13.6 A3.8 3.8 0 1 0 38.2 13.6 A3.8 3.8 0 1 0 30.6 13.6 Z" fill="#fff"/>
    <path d="M9.8 24 A3.8 3.8 0 1 0 17.4 24 A3.8 3.8 0 1 0 9.8 24 Z" fill="#fff"/>
    <path d="M30.6 24 A3.8 3.8 0 1 0 38.2 24 A3.8 3.8 0 1 0 30.6 24 Z" fill="#fff"/>
    <path d="M9.8 34.4 A3.8 3.8 0 1 0 17.4 34.4 A3.8 3.8 0 1 0 9.8 34.4 Z" fill="#fff"/>
    <path d="M30.6 34.4 A3.8 3.8 0 1 0 38.2 34.4 A3.8 3.8 0 1 0 30.6 34.4 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="die">
    <path class="gap" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path class="ko" d="M9.8 13.6 A3.8 3.8 0 1 0 17.4 13.6 A3.8 3.8 0 1 0 9.8 13.6 Z"/>
    <path class="ko" d="M30.6 13.6 A3.8 3.8 0 1 0 38.2 13.6 A3.8 3.8 0 1 0 30.6 13.6 Z"/>
    <path class="ko" d="M9.8 24 A3.8 3.8 0 1 0 17.4 24 A3.8 3.8 0 1 0 9.8 24 Z"/>
    <path class="ko" d="M30.6 24 A3.8 3.8 0 1 0 38.2 24 A3.8 3.8 0 1 0 30.6 24 Z"/>
    <path class="ko" d="M9.8 34.4 A3.8 3.8 0 1 0 17.4 34.4 A3.8 3.8 0 1 0 9.8 34.4 Z"/>
    <path class="ko" d="M30.6 34.4 A3.8 3.8 0 1 0 38.2 34.4 A3.8 3.8 0 1 0 30.6 34.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="die">
    <path class="s" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path class="s lt" d="M9.8 13.6 A3.8 3.8 0 1 0 17.4 13.6 A3.8 3.8 0 1 0 9.8 13.6 Z"/>
    <path class="s lt" d="M30.6 13.6 A3.8 3.8 0 1 0 38.2 13.6 A3.8 3.8 0 1 0 30.6 13.6 Z"/>
    <path class="s lt" d="M9.8 24 A3.8 3.8 0 1 0 17.4 24 A3.8 3.8 0 1 0 9.8 24 Z"/>
    <path class="s lt" d="M30.6 24 A3.8 3.8 0 1 0 38.2 24 A3.8 3.8 0 1 0 30.6 24 Z"/>
    <path class="s lt" d="M9.8 34.4 A3.8 3.8 0 1 0 17.4 34.4 A3.8 3.8 0 1 0 9.8 34.4 Z"/>
    <path class="s lt" d="M30.6 34.4 A3.8 3.8 0 1 0 38.2 34.4 A3.8 3.8 0 1 0 30.6 34.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { all: null, die: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 660, sfx: "rattle" },
  ],
};
