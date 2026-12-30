// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paper-shredder", label: "Paper shredder", group: "School & office", story: "Turns it to ribbons", color: "#7C8DB5", accent: "#4A90FF",
  body: "plastic", size: 2,
  glass: { front: ["body"], back: ["sheet", "strips"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sheet">
    <path class="sh" d="M15 3 H33 A2 2 0 0 1 35 5 V15 A2 2 0 0 1 33 17 H15 A2 2 0 0 1 13 15 V5 A2 2 0 0 1 15 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15 3 H33 A2 2 0 0 1 35 5 V15 A2 2 0 0 1 33 17 H15 A2 2 0 0 1 13 15 V5 A2 2 0 0 1 15 3 Z" fill="#4A90FF"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 14 H40 A4 4 0 0 1 44 18 V23 A4 4 0 0 1 40 27 H8 A4 4 0 0 1 4 23 V18 A4 4 0 0 1 8 14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 14 H40 A4 4 0 0 1 44 18 V23 A4 4 0 0 1 40 27 H8 A4 4 0 0 1 4 23 V18 A4 4 0 0 1 8 14 Z" fill="#7C8DB5"/>
    <path d="M11 20.4 L37 20.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="strips">
    <path class="sh" d="M9.8 30 A2.2 2.2 0 0 1 14.2 30 L14.2 42.4 A2.2 2.2 0 0 1 9.8 42.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9.8 30 A2.2 2.2 0 0 1 14.2 30 L14.2 42.4 A2.2 2.2 0 0 1 9.8 42.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M17.8 30 A2.2 2.2 0 0 1 22.2 30 L22.2 42.4 A2.2 2.2 0 0 1 17.8 42.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17.8 30 A2.2 2.2 0 0 1 22.2 30 L22.2 42.4 A2.2 2.2 0 0 1 17.8 42.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M25.8 30 A2.2 2.2 0 0 1 30.2 30 L30.2 42.4 A2.2 2.2 0 0 1 25.8 42.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M25.8 30 A2.2 2.2 0 0 1 30.2 30 L30.2 42.4 A2.2 2.2 0 0 1 25.8 42.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M33.8 30 A2.2 2.2 0 0 1 38.2 30 L38.2 42.4 A2.2 2.2 0 0 1 33.8 42.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33.8 30 A2.2 2.2 0 0 1 38.2 30 L38.2 42.4 A2.2 2.2 0 0 1 33.8 42.4 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sheet">
    <path class="gap" d="M15 3 H33 A2 2 0 0 1 35 5 V15 A2 2 0 0 1 33 17 H15 A2 2 0 0 1 13 15 V5 A2 2 0 0 1 15 3 Z"/>
    <path d="M15 3 H33 A2 2 0 0 1 35 5 V15 A2 2 0 0 1 33 17 H15 A2 2 0 0 1 13 15 V5 A2 2 0 0 1 15 3 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 14 H40 A4 4 0 0 1 44 18 V23 A4 4 0 0 1 40 27 H8 A4 4 0 0 1 4 23 V18 A4 4 0 0 1 8 14 Z"/>
    <path d="M8 14 H40 A4 4 0 0 1 44 18 V23 A4 4 0 0 1 40 27 H8 A4 4 0 0 1 4 23 V18 A4 4 0 0 1 8 14 Z"/>
    <path class="ko" d="M11 20.54 Q11 22.24 12.7 22.24 L35.3 22.24 Q37 22.24 37 20.54 L37 20.26 Q37 18.56 35.3 18.56 L12.7 18.56 Q11 18.56 11 20.26 Z"/>
    </g>
    <g data-part="strips">
    <path class="gap" d="M9.8 30 A2.2 2.2 0 0 1 14.2 30 L14.2 42.4 A2.2 2.2 0 0 1 9.8 42.4 Z"/>
    <path d="M9.8 30 A2.2 2.2 0 0 1 14.2 30 L14.2 42.4 A2.2 2.2 0 0 1 9.8 42.4 Z"/>
    <path class="gap" d="M17.8 30 A2.2 2.2 0 0 1 22.2 30 L22.2 42.4 A2.2 2.2 0 0 1 17.8 42.4 Z"/>
    <path d="M17.8 30 A2.2 2.2 0 0 1 22.2 30 L22.2 42.4 A2.2 2.2 0 0 1 17.8 42.4 Z"/>
    <path class="gap" d="M25.8 30 A2.2 2.2 0 0 1 30.2 30 L30.2 42.4 A2.2 2.2 0 0 1 25.8 42.4 Z"/>
    <path d="M25.8 30 A2.2 2.2 0 0 1 30.2 30 L30.2 42.4 A2.2 2.2 0 0 1 25.8 42.4 Z"/>
    <path class="gap" d="M33.8 30 A2.2 2.2 0 0 1 38.2 30 L38.2 42.4 A2.2 2.2 0 0 1 33.8 42.4 Z"/>
    <path d="M33.8 30 A2.2 2.2 0 0 1 38.2 30 L38.2 42.4 A2.2 2.2 0 0 1 33.8 42.4 Z"/>
    </g>`,
  line: `
    <g data-part="sheet">
    <path class="s ac" d="M15 3 H33 A2 2 0 0 1 35 5 V15 A2 2 0 0 1 33 17 H15 A2 2 0 0 1 13 15 V5 A2 2 0 0 1 15 3 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 14 H40 A4 4 0 0 1 44 18 V23 A4 4 0 0 1 40 27 H8 A4 4 0 0 1 4 23 V18 A4 4 0 0 1 8 14 Z"/>
    <path d="M11 20.4 L37 20.4"/>
    </g>
    <g data-part="strips">
    <path class="s ac" d="M9.8 30 A2.2 2.2 0 0 1 14.2 30 L14.2 42.4 A2.2 2.2 0 0 1 9.8 42.4 Z"/>
    <path class="s ac" d="M17.8 30 A2.2 2.2 0 0 1 22.2 30 L22.2 42.4 A2.2 2.2 0 0 1 17.8 42.4 Z"/>
    <path class="s ac" d="M25.8 30 A2.2 2.2 0 0 1 30.2 30 L30.2 42.4 A2.2 2.2 0 0 1 25.8 42.4 Z"/>
    <path class="s ac" d="M33.8 30 A2.2 2.2 0 0 1 38.2 30 L38.2 42.4 A2.2 2.2 0 0 1 33.8 42.4 Z"/>
    </g>`,
  pen: { 0: [10.4, 5.6], 1: [34.4, 7], 3: "M12 29.3 L12 43.1", 4: "M20 29.3 L20 43.1", 5: "M28 29.3 L28 43.1", 6: "M36 29.3 L36 43.1" },
  parts: { sheet: null, body: null, strips: null },
  motion: [
    { verb: "slide", part: "sheet", by: [0, 3], hold: 50, sfx: "motor" },
    { verb: "slide", part: "strips", by: [0, 2.4], hold: 50, sfx: "none", delay: 80 },
  ],
};
