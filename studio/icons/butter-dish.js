// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "butter-dish", label: "Butter dish", group: "Kitchen things", story: "Soft at last", color: "#FFBE2E", accent: "#4A90FF",
  body: "ceramic", size: 0.4,
  glass: { front: ["butter"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M6.6 34 H41.4 A3.6 3.6 0 0 1 45 37.6 V38.4 A3.6 3.6 0 0 1 41.4 42 H6.6 A3.6 3.6 0 0 1 3 38.4 V37.6 A3.6 3.6 0 0 1 6.6 34 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.6 34 H41.4 A3.6 3.6 0 0 1 45 37.6 V38.4 A3.6 3.6 0 0 1 41.4 42 H6.6 A3.6 3.6 0 0 1 3 38.4 V37.6 A3.6 3.6 0 0 1 6.6 34 Z" fill="#4A90FF"/>
    </g>
    <g data-part="butter">
    <path class="sh" d="M8 20 L13 12 H41 V26 L37 33 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 20 L13 12 H41 V26 L37 33 H8 Z" fill="#FFBE2E"/>
    <path d="M8 20 L36 20 L41 13 M36 20 L36 33" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M6.6 34 H41.4 A3.6 3.6 0 0 1 45 37.6 V38.4 A3.6 3.6 0 0 1 41.4 42 H6.6 A3.6 3.6 0 0 1 3 38.4 V37.6 A3.6 3.6 0 0 1 6.6 34 Z"/>
    <path d="M6.6 34 H41.4 A3.6 3.6 0 0 1 45 37.6 V38.4 A3.6 3.6 0 0 1 41.4 42 H6.6 A3.6 3.6 0 0 1 3 38.4 V37.6 A3.6 3.6 0 0 1 6.6 34 Z"/>
    </g>
    <g data-part="butter">
    <path class="gap" d="M8 20 L13 12 H41 V26 L37 33 H8 Z"/>
    <path d="M8 20 L13 12 H41 V26 L37 33 H8 Z"/>
    <path class="ko" d="M8 20.1 Q8 21.4 9.3 21.4 L35.92 21.4 Q36.72 21.4 37.19 20.75 L41.39 14.87 Q42.14 13.82 41.08 13.06 L40.92 12.94 Q39.86 12.18 39.1 13.24 L35.74 17.95 Q35.28 18.6 34.48 18.6 L9.3 18.6 Q8 18.6 8 19.9 Z"/>
    <path class="ko" d="M35.9 20 Q34.6 20 34.6 21.3 L34.6 31.7 Q34.6 33 35.9 33 L36.1 33 Q37.4 33 37.4 31.7 L37.4 21.3 Q37.4 20 36.1 20 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M6.6 34 H41.4 A3.6 3.6 0 0 1 45 37.6 V38.4 A3.6 3.6 0 0 1 41.4 42 H6.6 A3.6 3.6 0 0 1 3 38.4 V37.6 A3.6 3.6 0 0 1 6.6 34 Z"/>
    </g>
    <g data-part="butter">
    <path class="s" d="M8 20 L13 12 H41 V26 L37 33 H8 Z"/>
    <path d="M8 20 L36 20 L41 13 M36 20 L36 33"/>
    </g>`,
  pen: { 0: [48.8, 6.7], 1: [22.4, 7.1] },
  parts: { plate: null, butter: null },
  motion: [
    { verb: "press", part: "butter", depth: 2, sfx: "squish" },
  ],
};
