// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "treasure-chest", label: "Treasure chest", group: "Beach & sea", story: "Gold glints inside", color: "#B5743A", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["lid", "box"], back: ["gold"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="gold">
    <path class="sh" d="M9 20 A5 5 0 1 0 19 20 A5 5 0 1 0 9 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 20 A5 5 0 1 0 19 20 A5 5 0 1 0 9 20 Z" fill="#FFBE2E"/>
    <path class="sh" d="M19 17.6 A5 5 0 1 0 29 17.6 A5 5 0 1 0 19 17.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19 17.6 A5 5 0 1 0 29 17.6 A5 5 0 1 0 19 17.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29 20 A5 5 0 1 0 39 20 A5 5 0 1 0 29 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29 20 A5 5 0 1 0 39 20 A5 5 0 1 0 29 20 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="lid">
    <path class="sh" d="M4 15 A11 11 0 0 1 15 4 H33 A11 11 0 0 1 44 15 V17 H4 Z" fill="#8a5b37" transform="translate(0 1.6)"/>
    <path d="M4 15 A11 11 0 0 1 15 4 H33 A11 11 0 0 1 44 15 V17 H4 Z" fill="#B5743A"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M7.4 23 H40.6 A3.4 3.4 0 0 1 44 26.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V26.4 A3.4 3.4 0 0 1 7.4 23 Z" fill="#8a5b37" transform="translate(0 1.6)"/>
    <path d="M7.4 23 H40.6 A3.4 3.4 0 0 1 44 26.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V26.4 A3.4 3.4 0 0 1 7.4 23 Z" fill="#B5743A"/>
    <path d="M21.4 20.4 H26.6 A2.4 2.4 0 0 1 29 22.8 V30 A2.4 2.4 0 0 1 26.6 32.4 H21.4 A2.4 2.4 0 0 1 19 30 V22.8 A2.4 2.4 0 0 1 21.4 20.4 Z" fill="#efe0d4"/>
    <path d="M11 24.4 L11 42.6 M37 24.4 L37 42.6" fill="none" stroke="#8a5b37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="26" r="1.8" fill="#8a5b37"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="gold">
    <path class="gap" d="M9 20 A5 5 0 1 0 19 20 A5 5 0 1 0 9 20 Z"/>
    <path d="M9 20 A5 5 0 1 0 19 20 A5 5 0 1 0 9 20 Z"/>
    <path class="gap" d="M19 17.6 A5 5 0 1 0 29 17.6 A5 5 0 1 0 19 17.6 Z"/>
    <path d="M19 17.6 A5 5 0 1 0 29 17.6 A5 5 0 1 0 19 17.6 Z"/>
    <path class="gap" d="M29 20 A5 5 0 1 0 39 20 A5 5 0 1 0 29 20 Z"/>
    <path d="M29 20 A5 5 0 1 0 39 20 A5 5 0 1 0 29 20 Z"/>
    </g>
    <g data-part="lid">
    <path class="gap" d="M4 15 A11 11 0 0 1 15 4 H33 A11 11 0 0 1 44 15 V17 H4 Z"/>
    <path d="M4 15 A11 11 0 0 1 15 4 H33 A11 11 0 0 1 44 15 V17 H4 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M7.4 23 H40.6 A3.4 3.4 0 0 1 44 26.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V26.4 A3.4 3.4 0 0 1 7.4 23 Z"/>
    <path d="M7.4 23 H40.6 A3.4 3.4 0 0 1 44 26.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V26.4 A3.4 3.4 0 0 1 7.4 23 Z"/>
    <path class="ko" d="M21.4 20.4 H26.6 A2.4 2.4 0 0 1 29 22.8 V30 A2.4 2.4 0 0 1 26.6 32.4 H21.4 A2.4 2.4 0 0 1 19 30 V22.8 A2.4 2.4 0 0 1 21.4 20.4 Z"/>
    <path class="ko" d="M10.9 24.4 Q9.6 24.4 9.6 25.7 L9.6 41.3 Q9.6 42.6 10.9 42.6 L11.1 42.6 Q12.4 42.6 12.4 41.3 L12.4 25.7 Q12.4 24.4 11.1 24.4 Z"/>
    <path class="ko" d="M36.9 24.4 Q35.6 24.4 35.6 25.7 L35.6 41.3 Q35.6 42.6 36.9 42.6 L37.1 42.6 Q38.4 42.6 38.4 41.3 L38.4 25.7 Q38.4 24.4 37.1 24.4 Z"/>
    <circle class="ko" cx="24" cy="26" r="1.8"/>
    </g>`,
  line: `
    <g data-part="gold">
    <path class="s ac" d="M9 20 A5 5 0 1 0 19 20 A5 5 0 1 0 9 20 Z"/>
    <path class="s ac" d="M19 17.6 A5 5 0 1 0 29 17.6 A5 5 0 1 0 19 17.6 Z"/>
    <path class="s ac" d="M29 20 A5 5 0 1 0 39 20 A5 5 0 1 0 29 20 Z"/>
    </g>
    <g data-part="lid">
    <path class="s" d="M4 15 A11 11 0 0 1 15 4 H33 A11 11 0 0 1 44 15 V17 H4 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M7.4 23 H40.6 A3.4 3.4 0 0 1 44 26.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V26.4 A3.4 3.4 0 0 1 7.4 23 Z"/>
    <path class="s lt" d="M21.4 20.4 H26.6 A2.4 2.4 0 0 1 29 22.8 V30 A2.4 2.4 0 0 1 26.6 32.4 H21.4 A2.4 2.4 0 0 1 19 30 V22.8 A2.4 2.4 0 0 1 21.4 20.4 Z"/>
    <path d="M11 24.4 L11 42.6 M37 24.4 L37 42.6"/>
    <circle class="dot" cx="24" cy="26" r="1.53"/>
    </g>`,
  pen: { 3: [39.8, 6.8], 4: [40.4, 7.4] },
  parts: { gold: null, lid: null, box: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -2.4], hold: 200, sfx: "coin" },
    { verb: "pop", part: "gold", scale: 1.12, sfx: "none", delay: 90 },
  ],
};
