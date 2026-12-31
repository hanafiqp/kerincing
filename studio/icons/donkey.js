// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "donkey", label: "Donkey", group: "More animals", story: "Will not move", color: "#7C8DB5", accent: "#A9683A",
  body: "creature", size: 0.9,
  glass: { front: ["face"], back: ["mane"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mane">
    <path class="sh" d="M20 5 H28 V17 H20 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M20 5 H28 V17 H20 Z" fill="#A9683A"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M14 16 C9 13 8 6 10 2.6 C15 3 18 8 18.6 13 H29.4 C30 8 33 3 38 2.6 C40 6 39 13 34 16 C36 24 33 32 33 37 A9 7.4 0 0 1 15 37 C15 32 12 24 14 16 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 16 C9 13 8 6 10 2.6 C15 3 18 8 18.6 13 H29.4 C30 8 33 3 38 2.6 C40 6 39 13 34 16 C36 24 33 32 33 37 A9 7.4 0 0 1 15 37 C15 32 12 24 14 16 Z" fill="#7C8DB5"/>
    <path d="M24 29 C30 29 32 33 32 37 A8 6.6 0 0 1 16 37 C16 33 18 29 24 29 Z" fill="#e2e6ef"/>
    <circle cx="18" cy="21" r="2" fill="#26315C"/>
    <circle cx="30" cy="21" r="2" fill="#26315C"/>
    <circle cx="21" cy="37" r="1.4" fill="#26315C"/>
    <circle cx="27" cy="37" r="1.4" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mane">
    <path class="gap" d="M20 5 H28 V17 H20 Z"/>
    <path d="M20 5 H28 V17 H20 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M14 16 C9 13 8 6 10 2.6 C15 3 18 8 18.6 13 H29.4 C30 8 33 3 38 2.6 C40 6 39 13 34 16 C36 24 33 32 33 37 A9 7.4 0 0 1 15 37 C15 32 12 24 14 16 Z"/>
    <path d="M14 16 C9 13 8 6 10 2.6 C15 3 18 8 18.6 13 H29.4 C30 8 33 3 38 2.6 C40 6 39 13 34 16 C36 24 33 32 33 37 A9 7.4 0 0 1 15 37 C15 32 12 24 14 16 Z"/>
    <path class="ko" d="M24 29 C30 29 32 33 32 37 A8 6.6 0 0 1 16 37 C16 33 18 29 24 29 Z"/>
    <circle class="ko" cx="18" cy="21" r="2"/>
    <circle class="ko" cx="30" cy="21" r="2"/>
    <circle class="ko" cx="21" cy="37" r="1.4"/>
    <circle class="ko" cx="27" cy="37" r="1.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mane">
    <path class="s ac" d="M20 5 H28 V17 H20 Z"/>
    </g>
    <g data-part="face">
    <path class="s" d="M14 16 C9 13 8 6 10 2.6 C15 3 18 8 18.6 13 H29.4 C30 8 33 3 38 2.6 C40 6 39 13 34 16 C36 24 33 32 33 37 A9 7.4 0 0 1 15 37 C15 32 12 24 14 16 Z"/>
    <path class="s lt" d="M24 29 C30 29 32 33 32 37 A8 6.6 0 0 1 16 37 C16 33 18 29 24 29 Z"/>
    <circle class="dot" cx="18" cy="21" r="1.7"/>
    <circle class="dot" cx="30" cy="21" r="1.7"/>
    <circle class="dot" cx="21" cy="37" r="1.3"/>
    <circle class="dot" cx="27" cy="37" r="1.3"/>
    </g>
    </g>`,
  pen: { 1: [59, 7.4] },
  parts: { all: null, mane: "all", face: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
