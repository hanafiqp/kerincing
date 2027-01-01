// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stack-pop", label: "Stack pop", group: "Data structures", story: "Last in, first out", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["plates"], back: ["top", "arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plates">
    <path class="sh" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z" fill="#16B8C4"/>
    <path class="sh" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M6 9 H30 A3 3 0 0 1 33 12 V14 A3 3 0 0 1 30 17 H6 A3 3 0 0 1 3 14 V12 A3 3 0 0 1 6 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 9 H30 A3 3 0 0 1 33 12 V14 A3 3 0 0 1 30 17 H6 A3 3 0 0 1 3 14 V12 A3 3 0 0 1 6 9 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M40.2 19 Q42 19 42 17.2 L42 6.2 Q42 4.4 40.2 4.4 L39.8 4.4 Q38 4.4 38 6.2 L38 17.2 Q38 19 39.8 19 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M40.2 19 Q42 19 42 17.2 L42 6.2 Q42 4.4 40.2 4.4 L39.8 4.4 Q38 4.4 38 6.2 L38 17.2 Q38 19 39.8 19 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36.74 8.22 Q37.81 9.32 38.9 8.25 L39.28 7.88 Q40 7.19 40.72 7.88 L41.1 8.25 Q42.19 9.32 43.26 8.22 L43.73 7.74 Q44.98 6.45 43.69 5.19 L40.72 2.31 Q40 1.61 39.28 2.31 L36.31 5.19 Q35.02 6.45 36.27 7.74 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36.74 8.22 Q37.81 9.32 38.9 8.25 L39.28 7.88 Q40 7.19 40.72 7.88 L41.1 8.25 Q42.19 9.32 43.26 8.22 L43.73 7.74 Q44.98 6.45 43.69 5.19 L40.72 2.31 Q40 1.61 39.28 2.31 L36.31 5.19 Q35.02 6.45 36.27 7.74 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plates">
    <path class="gap" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path class="gap" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M6 9 H30 A3 3 0 0 1 33 12 V14 A3 3 0 0 1 30 17 H6 A3 3 0 0 1 3 14 V12 A3 3 0 0 1 6 9 Z"/>
    <path d="M6 9 H30 A3 3 0 0 1 33 12 V14 A3 3 0 0 1 30 17 H6 A3 3 0 0 1 3 14 V12 A3 3 0 0 1 6 9 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M40.2 19 Q42 19 42 17.2 L42 6.2 Q42 4.4 40.2 4.4 L39.8 4.4 Q38 4.4 38 6.2 L38 17.2 Q38 19 39.8 19 Z"/>
    <path d="M40.2 19 Q42 19 42 17.2 L42 6.2 Q42 4.4 40.2 4.4 L39.8 4.4 Q38 4.4 38 6.2 L38 17.2 Q38 19 39.8 19 Z"/>
    <path class="gap" d="M36.74 8.22 Q37.81 9.32 38.9 8.25 L39.28 7.88 Q40 7.19 40.72 7.88 L41.1 8.25 Q42.19 9.32 43.26 8.22 L43.73 7.74 Q44.98 6.45 43.69 5.19 L40.72 2.31 Q40 1.61 39.28 2.31 L36.31 5.19 Q35.02 6.45 36.27 7.74 Z"/>
    <path d="M36.74 8.22 Q37.81 9.32 38.9 8.25 L39.28 7.88 Q40 7.19 40.72 7.88 L41.1 8.25 Q42.19 9.32 43.26 8.22 L43.73 7.74 Q44.98 6.45 43.69 5.19 L40.72 2.31 Q40 1.61 39.28 2.31 L36.31 5.19 Q35.02 6.45 36.27 7.74 Z"/>
    </g>`,
  line: `
    <g data-part="plates">
    <path class="s" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path class="s" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M6 9 H30 A3 3 0 0 1 33 12 V14 A3 3 0 0 1 30 17 H6 A3 3 0 0 1 3 14 V12 A3 3 0 0 1 6 9 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s ac" d="M40.2 19 Q42 19 42 17.2 L42 6.2 Q42 4.4 40.2 4.4 L39.8 4.4 Q38 4.4 38 6.2 L38 17.2 Q38 19 39.8 19 Z"/>
    <path class="s ac" d="M36.74 8.22 Q37.81 9.32 38.9 8.25 L39.28 7.88 Q40 7.19 40.72 7.88 L41.1 8.25 Q42.19 9.32 43.26 8.22 L43.73 7.74 Q44.98 6.45 43.69 5.19 L40.72 2.31 Q40 1.61 39.28 2.31 L36.31 5.19 Q35.02 6.45 36.27 7.74 Z"/>
    </g>`,
  pen: { 0: [45.2, 6.3], 1: [23.6, 6.3], 3: "M40 19 L40 4.4", 4: "M36.41 7.88 L40 4.4 L43.59 7.88" },
  parts: { plates: null, top: null, arrow: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3], hold: 50, sfx: "sent" },
    { verb: "slide", part: "arrow", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
