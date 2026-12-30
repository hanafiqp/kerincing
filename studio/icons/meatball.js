// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "meatball", label: "Meatball", group: "Food", story: "Rolls in sauce", color: "#A8573A", accent: "#4A90FF",
  body: "food", size: 0.3,
  glass: { front: ["bowl"], back: ["balls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bowl">
    <path class="sh" d="M4 26 H44 A20 18.4 0 0 1 4 26 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 26 H44 A20 18.4 0 0 1 4 26 Z" fill="#4A90FF"/>
    </g>
    <g data-part="balls">
    <path class="sh" d="M7.4 20 A7.6 7.6 0 1 0 22.6 20 A7.6 7.6 0 1 0 7.4 20 Z" fill="#804637" transform="translate(0 1.6)"/>
    <path d="M7.4 20 A7.6 7.6 0 1 0 22.6 20 A7.6 7.6 0 1 0 7.4 20 Z" fill="#A8573A"/>
    <path class="sh" d="M25.4 20 A7.6 7.6 0 1 0 40.6 20 A7.6 7.6 0 1 0 25.4 20 Z" fill="#804637" transform="translate(0 1.6)"/>
    <path d="M25.4 20 A7.6 7.6 0 1 0 40.6 20 A7.6 7.6 0 1 0 25.4 20 Z" fill="#A8573A"/>
    <path class="sh" d="M16.4 13 A7.6 7.6 0 1 0 31.6 13 A7.6 7.6 0 1 0 16.4 13 Z" fill="#804637" transform="translate(0 1.6)"/>
    <path d="M16.4 13 A7.6 7.6 0 1 0 31.6 13 A7.6 7.6 0 1 0 16.4 13 Z" fill="#A8573A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bowl">
    <path class="gap" d="M4 26 H44 A20 18.4 0 0 1 4 26 Z"/>
    <path d="M4 26 H44 A20 18.4 0 0 1 4 26 Z"/>
    </g>
    <g data-part="balls">
    <path class="gap" d="M7.4 20 A7.6 7.6 0 1 0 22.6 20 A7.6 7.6 0 1 0 7.4 20 Z"/>
    <path d="M7.4 20 A7.6 7.6 0 1 0 22.6 20 A7.6 7.6 0 1 0 7.4 20 Z"/>
    <path class="gap" d="M25.4 20 A7.6 7.6 0 1 0 40.6 20 A7.6 7.6 0 1 0 25.4 20 Z"/>
    <path d="M25.4 20 A7.6 7.6 0 1 0 40.6 20 A7.6 7.6 0 1 0 25.4 20 Z"/>
    <path class="gap" d="M16.4 13 A7.6 7.6 0 1 0 31.6 13 A7.6 7.6 0 1 0 16.4 13 Z"/>
    <path d="M16.4 13 A7.6 7.6 0 1 0 31.6 13 A7.6 7.6 0 1 0 16.4 13 Z"/>
    </g>`,
  line: `
    <g data-part="bowl">
    <path class="s ac" d="M4 26 H44 A20 18.4 0 0 1 4 26 Z"/>
    </g>
    <g data-part="balls">
    <path class="s" d="M7.4 20 A7.6 7.6 0 1 0 22.6 20 A7.6 7.6 0 1 0 7.4 20 Z"/>
    <path class="s" d="M25.4 20 A7.6 7.6 0 1 0 40.6 20 A7.6 7.6 0 1 0 25.4 20 Z"/>
    <path class="s" d="M16.4 13 A7.6 7.6 0 1 0 31.6 13 A7.6 7.6 0 1 0 16.4 13 Z"/>
    </g>`,
  pen: { 0: [41.6, 7] },
  parts: { bowl: null, balls: null },
  motion: [
    { verb: "slide", part: "balls", by: [0, -3], hold: 50, sfx: "squish" },
  ],
};
