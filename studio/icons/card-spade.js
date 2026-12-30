// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-spade", label: "Card spade", group: "Dice & chess", story: "Deals the ace of spades", color: "#4B5BD6",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#4B5BD6"/>
    <path d="M24 9 C26 13.4 35.6 18 35.6 25 A6 6 0 0 1 26.4 29.4 C26.6 32.4 27.4 34 29 35.4 H19 C20.6 34 21.4 32.4 21.6 29.4 A6 6 0 0 1 12.4 25 C12.4 18 22 13.4 24 9 Z" fill="#d7dbf6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="ko" d="M24 9 C26 13.4 35.6 18 35.6 25 A6 6 0 0 1 26.4 29.4 C26.6 32.4 27.4 34 29 35.4 H19 C20.6 34 21.4 32.4 21.6 29.4 A6 6 0 0 1 12.4 25 C12.4 18 22 13.4 24 9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="s lt" d="M24 9 C26 13.4 35.6 18 35.6 25 A6 6 0 0 1 26.4 29.4 C26.6 32.4 27.4 34 29 35.4 H19 C20.6 34 21.4 32.4 21.6 29.4 A6 6 0 0 1 12.4 25 C12.4 18 22 13.4 24 9 Z"/>
    </g>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { all: null, card: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 11, cycles: 1, tone: "none", sfx: "snip" },
  ],
};
