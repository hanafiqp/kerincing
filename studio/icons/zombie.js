// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "zombie", label: "Zombie", group: "Tales & fantasy", story: "Braaains, please", color: "#2FC274", accent: "#8B5CF6",
  body: "creature", size: 2,
  glass: { front: ["face"], back: [], top: ["hair", "scar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="face">
    <path class="sh" d="M14 7 H34 A6 6 0 0 1 40 13 V30 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 30 V13 A6 6 0 0 1 14 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M14 7 H34 A6 6 0 0 1 40 13 V30 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 30 V13 A6 6 0 0 1 14 7 Z" fill="#2FC274"/>
    <path d="M16 34 L32 34 M20 31.6 L20 36.4 M26 31.6 L26 36.4" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17" cy="22" r="3.4" fill="#26315C"/>
    <circle cx="31" cy="23" r="2" fill="#26315C"/>
    </g>
    <g data-part="hair">
    <path class="sh" d="M8 16 V12 C9 5 16 3 24 3 C32 3 39 5 40 12 V16 L35 12 L31 17 L26 12 L21 17 L16 12 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 16 V12 C9 5 16 3 24 3 C32 3 39 5 40 12 V16 L35 12 L31 17 L26 12 L21 17 L16 12 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="scar">
    <path d="M33 16 L38 20" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="face">
    <path class="gap" d="M14 7 H34 A6 6 0 0 1 40 13 V30 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 30 V13 A6 6 0 0 1 14 7 Z"/>
    <path d="M14 7 H34 A6 6 0 0 1 40 13 V30 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 30 V13 A6 6 0 0 1 14 7 Z"/>
    <path class="ko" d="M16 34.11 Q16 35.51 17.4 35.51 L30.6 35.51 Q32 35.51 32 34.11 L32 33.89 Q32 32.49 30.6 32.49 L17.4 32.49 Q16 32.49 16 33.89 Z"/>
    <path class="ko" d="M19.89 31.6 Q18.49 31.6 18.49 33 L18.49 35 Q18.49 36.4 19.89 36.4 L20.11 36.4 Q21.51 36.4 21.51 35 L21.51 33 Q21.51 31.6 20.11 31.6 Z"/>
    <path class="ko" d="M25.89 31.6 Q24.49 31.6 24.49 33 L24.49 35 Q24.49 36.4 25.89 36.4 L26.11 36.4 Q27.51 36.4 27.51 35 L27.51 33 Q27.51 31.6 26.11 31.6 Z"/>
    <circle class="ko" cx="17" cy="22" r="3.4"/>
    <circle class="ko" cx="31" cy="23" r="2"/>
    </g>
    <g data-part="hair">
    <path class="gap" d="M8 16 V12 C9 5 16 3 24 3 C32 3 39 5 40 12 V16 L35 12 L31 17 L26 12 L21 17 L16 12 Z"/>
    <path d="M8 16 V12 C9 5 16 3 24 3 C32 3 39 5 40 12 V16 L35 12 L31 17 L26 12 L21 17 L16 12 Z"/>
    </g>
    <g data-part="scar">
    <path class="ko" d="M32.94 16.08 Q32.12 17.1 33.14 17.91 L36.11 20.28 Q37.12 21.1 37.94 20.08 L38.06 19.92 Q38.88 18.9 37.86 18.09 L34.89 15.72 Q33.88 14.9 33.06 15.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="face">
    <path class="s" d="M14 7 H34 A6 6 0 0 1 40 13 V30 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 30 V13 A6 6 0 0 1 14 7 Z"/>
    <path d="M16 34 L32 34 M20 31.6 L20 36.4 M26 31.6 L26 36.4"/>
    <circle class="dot" cx="17" cy="22" r="2.89"/>
    <circle class="dot" cx="31" cy="23" r="1.7"/>
    </g>
    <g data-part="hair">
    <path class="s ac" d="M8 16 V12 C9 5 16 3 24 3 C32 3 39 5 40 12 V16 L35 12 L31 17 L26 12 L21 17 L16 12 Z"/>
    </g>
    <g data-part="scar">
    <path d="M33 16 L38 20"/>
    </g>
    </g>`,
  pen: { 0: [43.4, 7.4] },
  parts: { all: null, face: "all", hair: "all", scar: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 9, cycles: 1, tone: "none", sfx: "wind" },
  ],
};
