// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-club", label: "Card club", group: "Dice & chess", story: "Deals the ace of clubs", color: "#2FA85A",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#27824f" transform="translate(0 1.6)"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z" fill="#2FA85A"/>
    <path d="M24 10 A6.4 6.4 0 0 1 29.4 19.8 A6.4 6.4 0 1 1 26.4 30 C26.6 32.6 27.4 34.4 29 35.6 H19 C20.6 34.4 21.4 32.6 21.6 30 A6.4 6.4 0 1 1 18.6 19.8 A6.4 6.4 0 0 1 24 10 Z" fill="#d1ecdb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="ko" d="M24 10 A6.4 6.4 0 0 1 29.4 19.8 A6.4 6.4 0 1 1 26.4 30 C26.6 32.6 27.4 34.4 29 35.6 H19 C20.6 34.4 21.4 32.6 21.6 30 A6.4 6.4 0 1 1 18.6 19.8 A6.4 6.4 0 0 1 24 10 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M12.8 3.6 H35.2 A5.4 5.4 0 0 1 40.6 9 V38.6 A5.4 5.4 0 0 1 35.2 44 H12.8 A5.4 5.4 0 0 1 7.4 38.6 V9 A5.4 5.4 0 0 1 12.8 3.6 Z"/>
    <path class="s lt" d="M24 10 A6.4 6.4 0 0 1 29.4 19.8 A6.4 6.4 0 1 1 26.4 30 C26.6 32.6 27.4 34.4 29 35.6 H19 C20.6 34.4 21.4 32.6 21.6 30 A6.4 6.4 0 1 1 18.6 19.8 A6.4 6.4 0 0 1 24 10 Z"/>
    </g>
    </g>`,
  pen: { 0: [31.4, 7.4] },
  parts: { all: null, card: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [8, 44], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
  ],
};
