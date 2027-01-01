// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "catamaran", label: "Catamaran", group: "Boats", story: "Two hulls are better", color: "#16B8C4", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["deck", "hulls"], back: ["sails"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sails">
    <path class="sh" d="M22 3 V28 H7 C9 18 15 9 22 3 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 3 V28 H7 C9 18 15 9 22 3 Z" fill="#FFBE2E"/>
    <path class="sh" d="M27 9 C34 14 38 21 39 28 H27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 9 C34 14 38 21 39 28 H27 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="deck">
    <path class="sh" d="M5 35.2 A2.2 2.2 0 0 1 5 30.8 L43 30.8 A2.2 2.2 0 0 1 43 35.2 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 35.2 A2.2 2.2 0 0 1 5 30.8 L43 30.8 A2.2 2.2 0 0 1 43 35.2 Z" fill="#16B8C4"/>
    </g>
    <g data-part="hulls">
    <path class="sh" d="M3 36 H20 A7 7 0 0 1 13 43 H9 A6 6 0 0 1 3 36 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 36 H20 A7 7 0 0 1 13 43 H9 A6 6 0 0 1 3 36 Z" fill="#16B8C4"/>
    <path class="sh" d="M28 36 H45 A6 6 0 0 1 39 43 H35 A7 7 0 0 1 28 36 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28 36 H45 A6 6 0 0 1 39 43 H35 A7 7 0 0 1 28 36 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sails">
    <path class="gap" d="M22 3 V28 H7 C9 18 15 9 22 3 Z"/>
    <path d="M22 3 V28 H7 C9 18 15 9 22 3 Z"/>
    <path class="gap" d="M27 9 C34 14 38 21 39 28 H27 Z"/>
    <path d="M27 9 C34 14 38 21 39 28 H27 Z"/>
    </g>
    <g data-part="deck">
    <path class="gap" d="M5 35.2 A2.2 2.2 0 0 1 5 30.8 L43 30.8 A2.2 2.2 0 0 1 43 35.2 Z"/>
    <path d="M5 35.2 A2.2 2.2 0 0 1 5 30.8 L43 30.8 A2.2 2.2 0 0 1 43 35.2 Z"/>
    </g>
    <g data-part="hulls">
    <path class="gap" d="M3 36 H20 A7 7 0 0 1 13 43 H9 A6 6 0 0 1 3 36 Z"/>
    <path d="M3 36 H20 A7 7 0 0 1 13 43 H9 A6 6 0 0 1 3 36 Z"/>
    <path class="gap" d="M28 36 H45 A6 6 0 0 1 39 43 H35 A7 7 0 0 1 28 36 Z"/>
    <path d="M28 36 H45 A6 6 0 0 1 39 43 H35 A7 7 0 0 1 28 36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sails">
    <path class="s ac" d="M22 3 V28 H7 C9 18 15 9 22 3 Z"/>
    <path class="s ac" d="M27 9 C34 14 38 21 39 28 H27 Z"/>
    </g>
    <g data-part="deck">
    <path class="s" d="M5 35.2 A2.2 2.2 0 0 1 5 30.8 L43 30.8 A2.2 2.2 0 0 1 43 35.2 Z"/>
    </g>
    <g data-part="hulls">
    <path class="s" d="M3 36 H20 A7 7 0 0 1 13 43 H9 A6 6 0 0 1 3 36 Z"/>
    <path class="s" d="M28 36 H45 A6 6 0 0 1 39 43 H35 A7 7 0 0 1 28 36 Z"/>
    </g>
    </g>`,
  pen: { 0: [2, 6.2], 1: [7.4, 6.2], 2: "M4.3 33 L43.7 33" },
  parts: { all: null, sails: "all", deck: "all", hulls: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], amp: 5, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
