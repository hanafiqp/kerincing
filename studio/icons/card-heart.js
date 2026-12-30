// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-heart", label: "Card heart", group: "Dice & chess", story: "Deals the ace of hearts", color: "#FF4D6A",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#c13e5b" transform="translate(0 1.6)"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#FF4D6A"/>
    <path d="M24 34.72 C18.49 30.83 12.66 26.3 12.66 21.11 C12.66 14.31 21.08 13.01 24 19.17 C26.92 13.01 35.34 14.31 35.34 21.11 C35.34 26.3 29.51 30.83 24 34.72 Z" fill="#ffd8de"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="ko" d="M24 34.72 C18.49 30.83 12.66 26.3 12.66 21.11 C12.66 14.31 21.08 13.01 24 19.17 C26.92 13.01 35.34 14.31 35.34 21.11 C35.34 26.3 29.51 30.83 24 34.72 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="s lt" d="M24 34.72 C18.49 30.83 12.66 26.3 12.66 21.11 C12.66 14.31 21.08 13.01 24 19.17 C26.92 13.01 35.34 14.31 35.34 21.11 C35.34 26.3 29.51 30.83 24 34.72 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { all: null, card: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "rustle" },
  ],
};
