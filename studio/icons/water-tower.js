// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "water-tower", label: "Water tower", group: "Buildings", story: "Drips from the tank", color: "#4A90FF", accent: "#7C8DB5",
  body: "stone", size: 6,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10 10 A14 7 0 0 1 38 10 V25 A3 3 0 0 1 35 28 H13 A3 3 0 0 1 10 25 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 10 A14 7 0 0 1 38 10 V25 A3 3 0 0 1 35 28 H13 A3 3 0 0 1 10 25 Z" fill="#4A90FF"/>
    <path d="M10.6 18 L37.4 18" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M12.87 27.45 A2.2 2.2 0 0 1 17.13 28.55 L13.13 44.15 A2.2 2.2 0 0 1 8.87 43.05 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12.87 27.45 A2.2 2.2 0 0 1 17.13 28.55 L13.13 44.15 A2.2 2.2 0 0 1 8.87 43.05 Z" fill="#7C8DB5"/>
    <path class="sh" d="M30.87 28.55 A2.2 2.2 0 0 1 35.13 27.45 L39.13 43.05 A2.2 2.2 0 0 1 34.87 44.15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M30.87 28.55 A2.2 2.2 0 0 1 35.13 27.45 L39.13 43.05 A2.2 2.2 0 0 1 34.87 44.15 Z" fill="#7C8DB5"/>
    <path class="sh" d="M21.8 28 A2.2 2.2 0 0 1 26.2 28 L26.2 43.6 A2.2 2.2 0 0 1 21.8 43.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.8 28 A2.2 2.2 0 0 1 26.2 28 L26.2 43.6 A2.2 2.2 0 0 1 21.8 43.6 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10 10 A14 7 0 0 1 38 10 V25 A3 3 0 0 1 35 28 H13 A3 3 0 0 1 10 25 Z"/>
    <path d="M10 10 A14 7 0 0 1 38 10 V25 A3 3 0 0 1 35 28 H13 A3 3 0 0 1 10 25 Z"/>
    <path class="ko" d="M10.6 18.1 Q10.6 19.4 11.9 19.4 L36.1 19.4 Q37.4 19.4 37.4 18.1 L37.4 17.9 Q37.4 16.6 36.1 16.6 L11.9 16.6 Q10.6 16.6 10.6 17.9 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M12.87 27.45 A2.2 2.2 0 0 1 17.13 28.55 L13.13 44.15 A2.2 2.2 0 0 1 8.87 43.05 Z"/>
    <path d="M12.87 27.45 A2.2 2.2 0 0 1 17.13 28.55 L13.13 44.15 A2.2 2.2 0 0 1 8.87 43.05 Z"/>
    <path class="gap" d="M30.87 28.55 A2.2 2.2 0 0 1 35.13 27.45 L39.13 43.05 A2.2 2.2 0 0 1 34.87 44.15 Z"/>
    <path d="M30.87 28.55 A2.2 2.2 0 0 1 35.13 27.45 L39.13 43.05 A2.2 2.2 0 0 1 34.87 44.15 Z"/>
    <path class="gap" d="M21.8 28 A2.2 2.2 0 0 1 26.2 28 L26.2 43.6 A2.2 2.2 0 0 1 21.8 43.6 Z"/>
    <path d="M21.8 28 A2.2 2.2 0 0 1 26.2 28 L26.2 43.6 A2.2 2.2 0 0 1 21.8 43.6 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10 10 A14 7 0 0 1 38 10 V25 A3 3 0 0 1 35 28 H13 A3 3 0 0 1 10 25 Z"/>
    <path d="M10.6 18 L37.4 18"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M12.87 27.45 A2.2 2.2 0 0 1 17.13 28.55 L13.13 44.15 A2.2 2.2 0 0 1 8.87 43.05 Z"/>
    <path class="s ac" d="M30.87 28.55 A2.2 2.2 0 0 1 35.13 27.45 L39.13 43.05 A2.2 2.2 0 0 1 34.87 44.15 Z"/>
    <path class="s ac" d="M21.8 28 A2.2 2.2 0 0 1 26.2 28 L26.2 43.6 A2.2 2.2 0 0 1 21.8 43.6 Z"/>
    </g>`,
  pen: { 0: [28.4, 6.8], 2: "M15.17 27.32 L10.83 44.28", 3: "M32.83 27.32 L37.17 44.28", 4: "M24 27.3 L24 44.3" },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "body", depth: 2, sfx: "water" },
  ],
};
