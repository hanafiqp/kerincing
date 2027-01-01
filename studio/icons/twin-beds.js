// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "twin-beds", label: "Twin beds", group: "Beds & views", story: "No stolen blankets", color: "#16B8C4", accent: "#C98A3A",
  body: "cloth", size: 2,
  glass: { front: ["covers"], back: ["heads"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heads">
    <path class="sh" d="M6.6 8 H18.4 A3.6 3.6 0 0 1 22 11.6 V22.4 A3.6 3.6 0 0 1 18.4 26 H6.6 A3.6 3.6 0 0 1 3 22.4 V11.6 A3.6 3.6 0 0 1 6.6 8 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M6.6 8 H18.4 A3.6 3.6 0 0 1 22 11.6 V22.4 A3.6 3.6 0 0 1 18.4 26 H6.6 A3.6 3.6 0 0 1 3 22.4 V11.6 A3.6 3.6 0 0 1 6.6 8 Z" fill="#C98A3A"/>
    <path class="sh" d="M29.6 8 H41.4 A3.6 3.6 0 0 1 45 11.6 V22.4 A3.6 3.6 0 0 1 41.4 26 H29.6 A3.6 3.6 0 0 1 26 22.4 V11.6 A3.6 3.6 0 0 1 29.6 8 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M29.6 8 H41.4 A3.6 3.6 0 0 1 45 11.6 V22.4 A3.6 3.6 0 0 1 41.4 26 H29.6 A3.6 3.6 0 0 1 26 22.4 V11.6 A3.6 3.6 0 0 1 29.6 8 Z" fill="#C98A3A"/>
    <path d="M9.2 13.6 H15.8 A2.8 2.8 0 0 1 18.6 16.4 V18.8 A2.8 2.8 0 0 1 15.8 21.6 H9.2 A2.8 2.8 0 0 1 6.4 18.8 V16.4 A2.8 2.8 0 0 1 9.2 13.6 Z" fill="#f3e5d4"/>
    <path d="M32.2 13.6 H38.8 A2.8 2.8 0 0 1 41.6 16.4 V18.8 A2.8 2.8 0 0 1 38.8 21.6 H32.2 A2.8 2.8 0 0 1 29.4 18.8 V16.4 A2.8 2.8 0 0 1 32.2 13.6 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="covers">
    <path class="sh" d="M3.6 25 A3 3 0 0 1 6.6 22 H18.4 A3 3 0 0 1 21.4 25 V41 H3.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.6 25 A3 3 0 0 1 6.6 22 H18.4 A3 3 0 0 1 21.4 25 V41 H3.6 Z" fill="#16B8C4"/>
    <path class="sh" d="M26.6 25 A3 3 0 0 1 29.6 22 H41.4 A3 3 0 0 1 44.4 25 V41 H26.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M26.6 25 A3 3 0 0 1 29.6 22 H41.4 A3 3 0 0 1 44.4 25 V41 H26.6 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heads">
    <path class="gap" d="M6.6 8 H18.4 A3.6 3.6 0 0 1 22 11.6 V22.4 A3.6 3.6 0 0 1 18.4 26 H6.6 A3.6 3.6 0 0 1 3 22.4 V11.6 A3.6 3.6 0 0 1 6.6 8 Z"/>
    <path d="M6.6 8 H18.4 A3.6 3.6 0 0 1 22 11.6 V22.4 A3.6 3.6 0 0 1 18.4 26 H6.6 A3.6 3.6 0 0 1 3 22.4 V11.6 A3.6 3.6 0 0 1 6.6 8 Z"/>
    <path class="gap" d="M29.6 8 H41.4 A3.6 3.6 0 0 1 45 11.6 V22.4 A3.6 3.6 0 0 1 41.4 26 H29.6 A3.6 3.6 0 0 1 26 22.4 V11.6 A3.6 3.6 0 0 1 29.6 8 Z"/>
    <path d="M29.6 8 H41.4 A3.6 3.6 0 0 1 45 11.6 V22.4 A3.6 3.6 0 0 1 41.4 26 H29.6 A3.6 3.6 0 0 1 26 22.4 V11.6 A3.6 3.6 0 0 1 29.6 8 Z"/>
    <path class="ko" d="M9.2 13.6 H15.8 A2.8 2.8 0 0 1 18.6 16.4 V18.8 A2.8 2.8 0 0 1 15.8 21.6 H9.2 A2.8 2.8 0 0 1 6.4 18.8 V16.4 A2.8 2.8 0 0 1 9.2 13.6 Z"/>
    <path class="ko" d="M32.2 13.6 H38.8 A2.8 2.8 0 0 1 41.6 16.4 V18.8 A2.8 2.8 0 0 1 38.8 21.6 H32.2 A2.8 2.8 0 0 1 29.4 18.8 V16.4 A2.8 2.8 0 0 1 32.2 13.6 Z"/>
    </g>
    <g data-part="covers">
    <path class="gap" d="M3.6 25 A3 3 0 0 1 6.6 22 H18.4 A3 3 0 0 1 21.4 25 V41 H3.6 Z"/>
    <path d="M3.6 25 A3 3 0 0 1 6.6 22 H18.4 A3 3 0 0 1 21.4 25 V41 H3.6 Z"/>
    <path class="gap" d="M26.6 25 A3 3 0 0 1 29.6 22 H41.4 A3 3 0 0 1 44.4 25 V41 H26.6 Z"/>
    <path d="M26.6 25 A3 3 0 0 1 29.6 22 H41.4 A3 3 0 0 1 44.4 25 V41 H26.6 Z"/>
    </g>`,
  line: `
    <g data-part="heads">
    <path class="s ac" d="M6.6 8 H18.4 A3.6 3.6 0 0 1 22 11.6 V22.4 A3.6 3.6 0 0 1 18.4 26 H6.6 A3.6 3.6 0 0 1 3 22.4 V11.6 A3.6 3.6 0 0 1 6.6 8 Z"/>
    <path class="s ac" d="M29.6 8 H41.4 A3.6 3.6 0 0 1 45 11.6 V22.4 A3.6 3.6 0 0 1 41.4 26 H29.6 A3.6 3.6 0 0 1 26 22.4 V11.6 A3.6 3.6 0 0 1 29.6 8 Z"/>
    <path class="s lt" d="M9.2 13.6 H15.8 A2.8 2.8 0 0 1 18.6 16.4 V18.8 A2.8 2.8 0 0 1 15.8 21.6 H9.2 A2.8 2.8 0 0 1 6.4 18.8 V16.4 A2.8 2.8 0 0 1 9.2 13.6 Z"/>
    <path class="s lt" d="M32.2 13.6 H38.8 A2.8 2.8 0 0 1 41.6 16.4 V18.8 A2.8 2.8 0 0 1 38.8 21.6 H32.2 A2.8 2.8 0 0 1 29.4 18.8 V16.4 A2.8 2.8 0 0 1 32.2 13.6 Z"/>
    </g>
    <g data-part="covers">
    <path class="s" d="M3.6 25 A3 3 0 0 1 6.6 22 H18.4 A3 3 0 0 1 21.4 25 V41 H3.6 Z"/>
    <path class="s" d="M26.6 25 A3 3 0 0 1 29.6 22 H41.4 A3 3 0 0 1 44.4 25 V41 H26.6 Z"/>
    </g>`,
  pen: { 0: [3.8, 6.2], 1: [3.8, 6.2] },
  parts: { heads: null, covers: null },
  motion: [
    { verb: "slide", part: "covers", by: [0, -2.4], hold: 50, sfx: "rustle" },
  ],
};
