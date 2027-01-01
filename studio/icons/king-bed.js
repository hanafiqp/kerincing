// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "king-bed", label: "King bed", group: "Beds & views", story: "Room for a whole family", color: "#8B5CF6", accent: "#FFBE2E",
  body: "cloth", size: 2,
  glass: { front: ["cover"], back: ["head", "legs"], top: ["crown"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M7 5 H41 A4 4 0 0 1 45 9 V21 A4 4 0 0 1 41 25 H7 A4 4 0 0 1 3 21 V9 A4 4 0 0 1 7 5 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7 5 H41 A4 4 0 0 1 45 9 V21 A4 4 0 0 1 41 25 H7 A4 4 0 0 1 3 21 V9 A4 4 0 0 1 7 5 Z" fill="#C98A3A"/>
    <path d="M11 13.6 H19 A3 3 0 0 1 22 16.6 V19.6 A3 3 0 0 1 19 22.6 H11 A3 3 0 0 1 8 19.6 V16.6 A3 3 0 0 1 11 13.6 Z" fill="#f3e5d4"/>
    <path d="M29 13.6 H37 A3 3 0 0 1 40 16.6 V19.6 A3 3 0 0 1 37 22.6 H29 A3 3 0 0 1 26 19.6 V16.6 A3 3 0 0 1 29 13.6 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M4 26 A4 4 0 0 1 8 22 H40 A4 4 0 0 1 44 26 V39 H4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 26 A4 4 0 0 1 8 22 H40 A4 4 0 0 1 44 26 V39 H4 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M5 40 A2 2 0 0 1 9 40 L9 43.6 A2 2 0 0 1 5 43.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 40 A2 2 0 0 1 9 40 L9 43.6 A2 2 0 0 1 5 43.6 Z" fill="#C98A3A"/>
    <path class="sh" d="M39 40 A2 2 0 0 1 43 40 L43 43.6 A2 2 0 0 1 39 43.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M39 40 A2 2 0 0 1 43 40 L43 43.6 A2 2 0 0 1 39 43.6 Z" fill="#C98A3A"/>
    </g>
    <g data-part="crown">
    <path class="sh" d="M16 30 L20 33 L24 27.6 L28 33 L32 30 L30.6 37.4 H17.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16 30 L20 33 L24 27.6 L28 33 L32 30 L30.6 37.4 H17.4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M7 5 H41 A4 4 0 0 1 45 9 V21 A4 4 0 0 1 41 25 H7 A4 4 0 0 1 3 21 V9 A4 4 0 0 1 7 5 Z"/>
    <path d="M7 5 H41 A4 4 0 0 1 45 9 V21 A4 4 0 0 1 41 25 H7 A4 4 0 0 1 3 21 V9 A4 4 0 0 1 7 5 Z"/>
    <path class="ko" d="M11 13.6 H19 A3 3 0 0 1 22 16.6 V19.6 A3 3 0 0 1 19 22.6 H11 A3 3 0 0 1 8 19.6 V16.6 A3 3 0 0 1 11 13.6 Z"/>
    <path class="ko" d="M29 13.6 H37 A3 3 0 0 1 40 16.6 V19.6 A3 3 0 0 1 37 22.6 H29 A3 3 0 0 1 26 19.6 V16.6 A3 3 0 0 1 29 13.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M4 26 A4 4 0 0 1 8 22 H40 A4 4 0 0 1 44 26 V39 H4 Z"/>
    <path d="M4 26 A4 4 0 0 1 8 22 H40 A4 4 0 0 1 44 26 V39 H4 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M5 40 A2 2 0 0 1 9 40 L9 43.6 A2 2 0 0 1 5 43.6 Z"/>
    <path d="M5 40 A2 2 0 0 1 9 40 L9 43.6 A2 2 0 0 1 5 43.6 Z"/>
    <path class="gap" d="M39 40 A2 2 0 0 1 43 40 L43 43.6 A2 2 0 0 1 39 43.6 Z"/>
    <path d="M39 40 A2 2 0 0 1 43 40 L43 43.6 A2 2 0 0 1 39 43.6 Z"/>
    </g>
    <g data-part="crown">
    <path class="gap" d="M16 30 L20 33 L24 27.6 L28 33 L32 30 L30.6 37.4 H17.4 Z"/>
    <path d="M16 30 L20 33 L24 27.6 L28 33 L32 30 L30.6 37.4 H17.4 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s ac" d="M7 5 H41 A4 4 0 0 1 45 9 V21 A4 4 0 0 1 41 25 H7 A4 4 0 0 1 3 21 V9 A4 4 0 0 1 7 5 Z"/>
    <path class="s lt" d="M11 13.6 H19 A3 3 0 0 1 22 16.6 V19.6 A3 3 0 0 1 19 22.6 H11 A3 3 0 0 1 8 19.6 V16.6 A3 3 0 0 1 11 13.6 Z"/>
    <path class="s lt" d="M29 13.6 H37 A3 3 0 0 1 40 16.6 V19.6 A3 3 0 0 1 37 22.6 H29 A3 3 0 0 1 26 19.6 V16.6 A3 3 0 0 1 29 13.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M4 26 A4 4 0 0 1 8 22 H40 A4 4 0 0 1 44 26 V39 H4 Z"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M5 40 A2 2 0 0 1 9 40 L9 43.6 A2 2 0 0 1 5 43.6 Z"/>
    <path class="s ac" d="M39 40 A2 2 0 0 1 43 40 L43 43.6 A2 2 0 0 1 39 43.6 Z"/>
    </g>
    <g data-part="crown">
    <path class="s ac" d="M16 30 L20 33 L24 27.6 L28 33 L32 30 L30.6 37.4 H17.4 Z"/>
    </g>`,
  pen: { 0: [24.8, 7.4], 3: [48.2, 7.4], 4: "M7 39.5 L7 44.1", 5: "M41 39.5 L41 44.1" },
  parts: { head: null, cover: null, legs: null, crown: null },
  motion: [
    { verb: "slide", part: "cover", by: [0, -2.4], hold: 50, sfx: "rustle" },
    { verb: "slide", part: "crown", by: [0, -2.4], hold: 50, sfx: "none" },
  ],
};
