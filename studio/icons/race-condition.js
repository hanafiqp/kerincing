// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "race-condition", label: "Race condition", group: "Program flow", story: "Who gets there first?", color: "#2FC274", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["one"], back: ["lanes", "two", "finish"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lanes">
    <path class="sh" d="M3 16 A2 2 0 0 1 3 12 L15 12 A2 2 0 0 1 15 16 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 16 A2 2 0 0 1 3 12 L15 12 A2 2 0 0 1 15 16 Z" fill="#7C8DB5"/>
    <path class="sh" d="M3 36 A2 2 0 0 1 3 32 L9 32 A2 2 0 0 1 9 36 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 36 A2 2 0 0 1 3 32 L9 32 A2 2 0 0 1 9 36 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M18 14 A7 7 0 1 0 32 14 A7 7 0 1 0 18 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18 14 A7 7 0 1 0 32 14 A7 7 0 1 0 18 14 Z" fill="#2FC274"/>
    </g>
    <g data-part="two">
    <path class="sh" d="M12 34 A7 7 0 1 0 26 34 A7 7 0 1 0 12 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 34 A7 7 0 1 0 26 34 A7 7 0 1 0 12 34 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="finish">
    <path class="sh" d="M39.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H39.6 A2.6 2.6 0 0 1 37 42.4 V5.6 A2.6 2.6 0 0 1 39.6 3 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M39.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H39.6 A2.6 2.6 0 0 1 37 42.4 V5.6 A2.6 2.6 0 0 1 39.6 3 Z" fill="#26315C"/>
    <path d="M41 9 L41 14 M41 22 L41 27 M41 35 L41 40" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lanes">
    <path class="gap" d="M3 16 A2 2 0 0 1 3 12 L15 12 A2 2 0 0 1 15 16 Z"/>
    <path d="M3 16 A2 2 0 0 1 3 12 L15 12 A2 2 0 0 1 15 16 Z"/>
    <path class="gap" d="M3 36 A2 2 0 0 1 3 32 L9 32 A2 2 0 0 1 9 36 Z"/>
    <path d="M3 36 A2 2 0 0 1 3 32 L9 32 A2 2 0 0 1 9 36 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M18 14 A7 7 0 1 0 32 14 A7 7 0 1 0 18 14 Z"/>
    <path d="M18 14 A7 7 0 1 0 32 14 A7 7 0 1 0 18 14 Z"/>
    </g>
    <g data-part="two">
    <path class="gap" d="M12 34 A7 7 0 1 0 26 34 A7 7 0 1 0 12 34 Z"/>
    <path d="M12 34 A7 7 0 1 0 26 34 A7 7 0 1 0 12 34 Z"/>
    </g>
    <g data-part="finish">
    <path class="gap" d="M39.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H39.6 A2.6 2.6 0 0 1 37 42.4 V5.6 A2.6 2.6 0 0 1 39.6 3 Z"/>
    <path d="M39.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H39.6 A2.6 2.6 0 0 1 37 42.4 V5.6 A2.6 2.6 0 0 1 39.6 3 Z"/>
    <path class="ko" d="M40.86 9 Q39.16 9 39.16 10.7 L39.16 12.3 Q39.16 14 40.86 14 L41.14 14 Q42.84 14 42.84 12.3 L42.84 10.7 Q42.84 9 41.14 9 Z"/>
    <path class="ko" d="M40.86 22 Q39.16 22 39.16 23.7 L39.16 25.3 Q39.16 27 40.86 27 L41.14 27 Q42.84 27 42.84 25.3 L42.84 23.7 Q42.84 22 41.14 22 Z"/>
    <path class="ko" d="M40.86 35 Q39.16 35 39.16 36.7 L39.16 38.3 Q39.16 40 40.86 40 L41.14 40 Q42.84 40 42.84 38.3 L42.84 36.7 Q42.84 35 41.14 35 Z"/>
    </g>`,
  line: `
    <g data-part="lanes">
    <path class="s ac" d="M3 16 A2 2 0 0 1 3 12 L15 12 A2 2 0 0 1 15 16 Z"/>
    <path class="s ac" d="M3 36 A2 2 0 0 1 3 32 L9 32 A2 2 0 0 1 9 36 Z"/>
    </g>
    <g data-part="one">
    <path class="s" d="M18 14 A7 7 0 1 0 32 14 A7 7 0 1 0 18 14 Z"/>
    </g>
    <g data-part="two">
    <path class="s ac" d="M12 34 A7 7 0 1 0 26 34 A7 7 0 1 0 12 34 Z"/>
    </g>
    <g data-part="finish">
    <path class="s ac" d="M39.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H39.6 A2.6 2.6 0 0 1 37 42.4 V5.6 A2.6 2.6 0 0 1 39.6 3 Z"/>
    <path d="M41 9 L41 14 M41 22 L41 27 M41 35 L41 40"/>
    </g>`,
  pen: { 0: "M2.5 14 L15.5 14", 1: "M2.5 34 L9.5 34", 2: [23, 6.2], 4: [8.6, 6.8] },
  parts: { lanes: null, one: null, two: null, finish: null },
  motion: [
    { verb: "slide", part: "one", by: [5, 0], hold: 50, sfx: "glide" },
    { verb: "slide", part: "two", by: [9, 0], hold: 50, sfx: "none" },
  ],
};
