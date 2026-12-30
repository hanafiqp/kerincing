// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dice-1", label: "Dice 1", group: "Dice & chess", story: "Rolls and lands on 1", color: "#FF5263",
  body: "wood", size: 0.25,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="die">
    <path class="sh" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z" fill="#FF5263"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="die">
    <path class="gap" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path class="ko" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="die">
    <path class="s" d="M13.6 4.6 H34.4 A9 9 0 0 1 43.4 13.6 V34.4 A9 9 0 0 1 34.4 43.4 H13.6 A9 9 0 0 1 4.6 34.4 V13.6 A9 9 0 0 1 13.6 4.6 Z"/>
    <path class="s lt" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { all: null, die: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 460, sfx: "rattle" },
  ],
};
