// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chick", label: "Chick", group: "More animals", story: "Just out of the egg", color: "#FFBE2E", accent: "#FF8A3D",
  body: "creature", size: 0.1,
  glass: { front: ["shell"], back: ["chick"], top: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shell">
    <path class="sh" d="M8 29 L13 33 L18.6 28 L24 33 L29.4 28 L35 33 L40 29 C40 39 33 45 24 45 C15 45 8 39 8 29 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8 29 L13 33 L18.6 28 L24 33 L29.4 28 L35 33 L40 29 C40 39 33 45 24 45 C15 45 8 39 8 29 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="chick">
    <path class="sh" d="M24 5 C34 5 39 13 39 22 C39 31 32 36 24 36 C16 36 9 31 9 22 C9 13 14 5 24 5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 5 C34 5 39 13 39 22 C39 31 32 36 24 36 C16 36 9 31 9 22 C9 13 14 5 24 5 Z" fill="#FFBE2E"/>
    <circle cx="17.4" cy="18.6" r="2" fill="#26315C"/>
    <circle cx="30.6" cy="18.6" r="2" fill="#26315C"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M20.81 23.14 Q20 22 21.4 22 L26.6 22 Q28 22 27.19 23.14 L24.81 26.46 Q24 27.6 23.19 26.46 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.81 23.14 Q20 22 21.4 22 L26.6 22 Q28 22 27.19 23.14 L24.81 26.46 Q24 27.6 23.19 26.46 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shell">
    <path class="gap" d="M8 29 L13 33 L18.6 28 L24 33 L29.4 28 L35 33 L40 29 C40 39 33 45 24 45 C15 45 8 39 8 29 Z"/>
    <path d="M8 29 L13 33 L18.6 28 L24 33 L29.4 28 L35 33 L40 29 C40 39 33 45 24 45 C15 45 8 39 8 29 Z"/>
    </g>
    <g data-part="chick">
    <path class="gap" d="M24 5 C34 5 39 13 39 22 C39 31 32 36 24 36 C16 36 9 31 9 22 C9 13 14 5 24 5 Z"/>
    <path d="M24 5 C34 5 39 13 39 22 C39 31 32 36 24 36 C16 36 9 31 9 22 C9 13 14 5 24 5 Z"/>
    <circle class="ko" cx="17.4" cy="18.6" r="2"/>
    <circle class="ko" cx="30.6" cy="18.6" r="2"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M20.81 23.14 Q20 22 21.4 22 L26.6 22 Q28 22 27.19 23.14 L24.81 26.46 Q24 27.6 23.19 26.46 Z"/>
    <path d="M20.81 23.14 Q20 22 21.4 22 L26.6 22 Q28 22 27.19 23.14 L24.81 26.46 Q24 27.6 23.19 26.46 Z"/>
    </g>`,
  line: `
    <g data-part="shell">
    <path class="s ac" d="M8 29 L13 33 L18.6 28 L24 33 L29.4 28 L35 33 L40 29 C40 39 33 45 24 45 C15 45 8 39 8 29 Z"/>
    </g>
    <g data-part="chick">
    <path class="s" d="M24 5 C34 5 39 13 39 22 C39 31 32 36 24 36 C16 36 9 31 9 22 C9 13 14 5 24 5 Z"/>
    <circle class="dot" cx="17.4" cy="18.6" r="1.7"/>
    <circle class="dot" cx="30.6" cy="18.6" r="1.7"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M20.81 23.14 Q20 22 21.4 22 L26.6 22 Q28 22 27.19 23.14 L24.81 26.46 Q24 27.6 23.19 26.46 Z"/>
    </g>`,
  pen: { 0: [46.4, 6.7], 1: [11.6, 6.9] },
  parts: { shell: null, chick: null, beak: null },
  motion: [
    { verb: "slide", part: "chick", by: [0, -4], hold: 50, sfx: "squeak" },
    { verb: "slide", part: "beak", by: [0, -4], hold: 50, sfx: "none" },
  ],
};
