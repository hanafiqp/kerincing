// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-hot", label: "Face hot", group: "Faces", story: "Pants in the heat", color: "#FF7A4A", accent: "#38B6FF",
  body: "creature", size: 1.1,
  glass: { front: ["head"], back: ["sweat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c15f43" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FF7A4A"/>
    </g>
    <g data-part="eyes">
    <path d="M13.2 18.6 L19.6 18.6 M28.4 18.6 L34.8 18.6" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mouth">
    <path d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z" fill="#5B3306"/>
    </g>
    <g data-part="sweat">
    <path class="sh" d="M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z" fill="#2e8cc9" transform="translate(0 1.6)"/>
    <path d="M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z" fill="#38B6FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path class="ko" d="M13.2 18.74 Q13.2 20.44 14.9 20.44 L17.9 20.44 Q19.6 20.44 19.6 18.74 L19.6 18.46 Q19.6 16.76 17.9 16.76 L14.9 16.76 Q13.2 16.76 13.2 18.46 Z"/>
    <path class="ko" d="M28.4 18.74 Q28.4 20.44 30.1 20.44 L33.1 20.44 Q34.8 20.44 34.8 18.74 L34.8 18.46 Q34.8 16.76 33.1 16.76 L30.1 16.76 Q28.4 16.76 28.4 18.46 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="sweat">
    <path class="gap" d="M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z"/>
    <path d="M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path d="M13.2 18.6 L19.6 18.6 M28.4 18.6 L34.8 18.6"/>
    </g>
    <g data-part="mouth">
    <path class="s lt" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="sweat">
    <path class="s ac" d="M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z"/>
    </g>`,
  pen: { 0: [55.4, 7.4] },
  parts: { head: null, eyes: null, mouth: null, sweat: null },
  motion: [
    { verb: "slide", part: "mouth", by: [0, 2], hold: 160, sfx: "slurp" },
    { verb: "slide", part: "sweat", by: [0, 5], hold: 50, sfx: "drop", delay: 160 },
  ],
};
