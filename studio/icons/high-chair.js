// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "high-chair", label: "High chair", group: "Baby", story: "Dinner time", color: "#2FC274", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["seat"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="legs">
    <path class="sh" d="M12.85 27.19 A2.3 2.3 0 0 1 17.15 28.81 L11.15 44.81 A2.3 2.3 0 0 1 6.85 43.19 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12.85 27.19 A2.3 2.3 0 0 1 17.15 28.81 L11.15 44.81 A2.3 2.3 0 0 1 6.85 43.19 Z" fill="#C98A3A"/>
    <path class="sh" d="M30.85 28.81 A2.3 2.3 0 0 1 35.15 27.19 L41.15 43.19 A2.3 2.3 0 0 1 36.85 44.81 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M30.85 28.81 A2.3 2.3 0 0 1 35.15 27.19 L41.15 43.19 A2.3 2.3 0 0 1 36.85 44.81 Z" fill="#C98A3A"/>
    <path class="sh" d="M13 38.9 A1.9 1.9 0 0 1 13 35.1 L35 35.1 A1.9 1.9 0 0 1 35 38.9 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M13 38.9 A1.9 1.9 0 0 1 13 35.1 L35 35.1 A1.9 1.9 0 0 1 35 38.9 Z" fill="#C98A3A"/>
    </g>
    <g data-part="seat">
    <path class="sh" d="M19 3.4 H29 A5 5 0 0 1 34 8.4 V16.4 A5 5 0 0 1 29 21.4 H19 A5 5 0 0 1 14 16.4 V8.4 A5 5 0 0 1 19 3.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 3.4 H29 A5 5 0 0 1 34 8.4 V16.4 A5 5 0 0 1 29 21.4 H19 A5 5 0 0 1 14 16.4 V8.4 A5 5 0 0 1 19 3.4 Z" fill="#2FC274"/>
    <path class="sh" d="M9 21 H39 A3 3 0 0 1 42 24 V25.6 A3 3 0 0 1 39 28.6 H9 A3 3 0 0 1 6 25.6 V24 A3 3 0 0 1 9 21 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 21 H39 A3 3 0 0 1 42 24 V25.6 A3 3 0 0 1 39 28.6 H9 A3 3 0 0 1 6 25.6 V24 A3 3 0 0 1 9 21 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="legs">
    <path class="gap" d="M12.85 27.19 A2.3 2.3 0 0 1 17.15 28.81 L11.15 44.81 A2.3 2.3 0 0 1 6.85 43.19 Z"/>
    <path d="M12.85 27.19 A2.3 2.3 0 0 1 17.15 28.81 L11.15 44.81 A2.3 2.3 0 0 1 6.85 43.19 Z"/>
    <path class="gap" d="M30.85 28.81 A2.3 2.3 0 0 1 35.15 27.19 L41.15 43.19 A2.3 2.3 0 0 1 36.85 44.81 Z"/>
    <path d="M30.85 28.81 A2.3 2.3 0 0 1 35.15 27.19 L41.15 43.19 A2.3 2.3 0 0 1 36.85 44.81 Z"/>
    <path class="gap" d="M13 38.9 A1.9 1.9 0 0 1 13 35.1 L35 35.1 A1.9 1.9 0 0 1 35 38.9 Z"/>
    <path d="M13 38.9 A1.9 1.9 0 0 1 13 35.1 L35 35.1 A1.9 1.9 0 0 1 35 38.9 Z"/>
    </g>
    <g data-part="seat">
    <path class="gap" d="M19 3.4 H29 A5 5 0 0 1 34 8.4 V16.4 A5 5 0 0 1 29 21.4 H19 A5 5 0 0 1 14 16.4 V8.4 A5 5 0 0 1 19 3.4 Z"/>
    <path d="M19 3.4 H29 A5 5 0 0 1 34 8.4 V16.4 A5 5 0 0 1 29 21.4 H19 A5 5 0 0 1 14 16.4 V8.4 A5 5 0 0 1 19 3.4 Z"/>
    <path class="gap" d="M9 21 H39 A3 3 0 0 1 42 24 V25.6 A3 3 0 0 1 39 28.6 H9 A3 3 0 0 1 6 25.6 V24 A3 3 0 0 1 9 21 Z"/>
    <path d="M9 21 H39 A3 3 0 0 1 42 24 V25.6 A3 3 0 0 1 39 28.6 H9 A3 3 0 0 1 6 25.6 V24 A3 3 0 0 1 9 21 Z"/>
    </g>`,
  line: `
    <g data-part="legs">
    <path class="s ac" d="M12.85 27.19 A2.3 2.3 0 0 1 17.15 28.81 L11.15 44.81 A2.3 2.3 0 0 1 6.85 43.19 Z"/>
    <path class="s ac" d="M30.85 28.81 A2.3 2.3 0 0 1 35.15 27.19 L41.15 43.19 A2.3 2.3 0 0 1 36.85 44.81 Z"/>
    <path class="s ac" d="M13 38.9 A1.9 1.9 0 0 1 13 35.1 L35 35.1 A1.9 1.9 0 0 1 35 38.9 Z"/>
    </g>
    <g data-part="seat">
    <path class="s" d="M19 3.4 H29 A5 5 0 0 1 34 8.4 V16.4 A5 5 0 0 1 29 21.4 H19 A5 5 0 0 1 14 16.4 V8.4 A5 5 0 0 1 19 3.4 Z"/>
    <path class="s" d="M9 21 H39 A3 3 0 0 1 42 24 V25.6 A3 3 0 0 1 39 28.6 H9 A3 3 0 0 1 6 25.6 V24 A3 3 0 0 1 9 21 Z"/>
    </g>`,
  pen: { 0: "M15.28 27.25 L8.72 44.75", 1: "M32.72 27.25 L39.28 44.75", 2: "M12.6 37 L35.4 37", 3: [15.2, 6.2], 4: "M40.7 24.8 L7.3 24.8" },
  parts: { legs: null, seat: null },
  motion: [
    { verb: "press", part: "seat", depth: 2, sfx: "chop" },
  ],
};
