// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "curry", label: "Curry", group: "Food", story: "Spices warm up", color: "#E39A1E", accent: "#CBD5EA",
  body: "food", size: 0.6,
  glass: { front: ["plate"], back: ["rice", "sauce"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rice">
    <path class="sh" d="M7 22 A10.4 10.4 0 0 1 25 14 L27 24 H7 Z" fill="#9aa3ba" transform="translate(0 1.6)"/>
    <path d="M7 22 A10.4 10.4 0 0 1 25 14 L27 24 H7 Z" fill="#CBD5EA"/>
    </g>
    <g data-part="sauce">
    <path class="sh" d="M21 24 C22 16 30 13 36 16 C40 18 41.4 21 41.4 24 Z" fill="#ac7723" transform="translate(0 1.6)"/>
    <path d="M21 24 C22 16 30 13 36 16 C40 18 41.4 21 41.4 24 Z" fill="#E39A1E"/>
    </g>
    <g data-part="plate">
    <path class="sh" d="M3.6 24 H44.4 C44.4 34 36 41 24 41 C12 41 3.6 34 3.6 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 24 H44.4 C44.4 34 36 41 24 41 C12 41 3.6 34 3.6 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rice">
    <path class="gap" d="M7 22 A10.4 10.4 0 0 1 25 14 L27 24 H7 Z"/>
    <path d="M7 22 A10.4 10.4 0 0 1 25 14 L27 24 H7 Z"/>
    </g>
    <g data-part="sauce">
    <path class="gap" d="M21 24 C22 16 30 13 36 16 C40 18 41.4 21 41.4 24 Z"/>
    <path d="M21 24 C22 16 30 13 36 16 C40 18 41.4 21 41.4 24 Z"/>
    </g>
    <g data-part="plate">
    <path class="gap" d="M3.6 24 H44.4 C44.4 34 36 41 24 41 C12 41 3.6 34 3.6 24 Z"/>
    <path d="M3.6 24 H44.4 C44.4 34 36 41 24 41 C12 41 3.6 34 3.6 24 Z"/>
    </g>`,
  line: `
    <g data-part="rice">
    <path class="s ac" d="M7 22 A10.4 10.4 0 0 1 25 14 L27 24 H7 Z"/>
    </g>
    <g data-part="sauce">
    <path class="s" d="M21 24 C22 16 30 13 36 16 C40 18 41.4 21 41.4 24 Z"/>
    </g>
    <g data-part="plate">
    <path class="s ac" d="M3.6 24 H44.4 C44.4 34 36 41 24 41 C12 41 3.6 34 3.6 24 Z"/>
    </g>`,
  pen: { 2: [47.6, 7] },
  parts: { rice: null, sauce: null, plate: null },
  motion: [
    { verb: "slide", part: "sauce", by: [0, -2.4], hold: 50, sfx: "steam" },
    { verb: "slide", part: "rice", by: [0, -2.4], hold: 50, sfx: "none", delay: 80 },
  ],
};
