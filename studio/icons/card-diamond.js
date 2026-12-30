// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-diamond", label: "Card diamond", group: "Dice & chess", story: "Deals the ace of diamonds", color: "#FF7A3D",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#c15f3a" transform="translate(0 1.6)"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#FF7A3D"/>
    <path d="M24 9.6 L34.6 23.6 L24 37.6 L13.4 23.6 Z" fill="#ffe2d4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="ko" d="M24 9.6 L34.6 23.6 L24 37.6 L13.4 23.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="s lt" d="M24 9.6 L34.6 23.6 L24 37.6 L13.4 23.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { all: null, card: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "swoosh" },
  ],
};
