// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ice-skate", label: "Ice skate", group: "Sports", story: "Carves the ice", color: "#16B8C4", accent: "#7C8DB5",
  body: "leather", size: 0.8,
  glass: { front: ["boot"], back: ["blade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M4.92 37.07 Q3.26 38.51 4.71 40.17 L5.98 41.64 Q7.95 43.9 10.95 43.9 L41.8 43.9 Q44 43.9 44 41.7 L44 41.5 Q44 39.3 41.8 39.3 L12.57 39.3 Q10.05 39.3 8.39 37.4 L8.18 37.15 Q6.74 35.49 5.08 36.93 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4.92 37.07 Q3.26 38.51 4.71 40.17 L5.98 41.64 Q7.95 43.9 10.95 43.9 L41.8 43.9 Q44 43.9 44 41.7 L44 41.5 Q44 39.3 41.8 39.3 L12.57 39.3 Q10.05 39.3 8.39 37.4 L8.18 37.15 Q6.74 35.49 5.08 36.93 Z" fill="#7C8DB5"/>
    <path class="sh" d="M12 35 A2 2 0 0 1 16 35 L16 41 A2 2 0 0 1 12 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 35 A2 2 0 0 1 16 35 L16 41 A2 2 0 0 1 12 41 Z" fill="#7C8DB5"/>
    <path class="sh" d="M32 35 A2 2 0 0 1 36 35 L36 41 A2 2 0 0 1 32 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M32 35 A2 2 0 0 1 36 35 L36 41 A2 2 0 0 1 32 41 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="boot">
    <path class="sh" d="M10 4 H25 V17 C31 18 41 20 41 28 V34 H7 V24 C9 18 10 12 10 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 4 H25 V17 C31 18 41 20 41 28 V34 H7 V24 C9 18 10 12 10 4 Z" fill="#16B8C4"/>
    <path d="M19 12 L25 12 M19 18.4 L26 18.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M4.92 37.07 Q3.26 38.51 4.71 40.17 L5.98 41.64 Q7.95 43.9 10.95 43.9 L41.8 43.9 Q44 43.9 44 41.7 L44 41.5 Q44 39.3 41.8 39.3 L12.57 39.3 Q10.05 39.3 8.39 37.4 L8.18 37.15 Q6.74 35.49 5.08 36.93 Z"/>
    <path d="M4.92 37.07 Q3.26 38.51 4.71 40.17 L5.98 41.64 Q7.95 43.9 10.95 43.9 L41.8 43.9 Q44 43.9 44 41.7 L44 41.5 Q44 39.3 41.8 39.3 L12.57 39.3 Q10.05 39.3 8.39 37.4 L8.18 37.15 Q6.74 35.49 5.08 36.93 Z"/>
    <path class="gap" d="M12 35 A2 2 0 0 1 16 35 L16 41 A2 2 0 0 1 12 41 Z"/>
    <path d="M12 35 A2 2 0 0 1 16 35 L16 41 A2 2 0 0 1 12 41 Z"/>
    <path class="gap" d="M32 35 A2 2 0 0 1 36 35 L36 41 A2 2 0 0 1 32 41 Z"/>
    <path d="M32 35 A2 2 0 0 1 36 35 L36 41 A2 2 0 0 1 32 41 Z"/>
    </g>
    <g data-part="boot">
    <path class="gap" d="M10 4 H25 V17 C31 18 41 20 41 28 V34 H7 V24 C9 18 10 12 10 4 Z"/>
    <path d="M10 4 H25 V17 C31 18 41 20 41 28 V34 H7 V24 C9 18 10 12 10 4 Z"/>
    <path class="ko" d="M19 12.12 Q19 13.62 20.5 13.62 L23.5 13.62 Q25 13.62 25 12.12 L25 11.88 Q25 10.38 23.5 10.38 L20.5 10.38 Q19 10.38 19 11.88 Z"/>
    <path class="ko" d="M19 18.52 Q19 20.02 20.5 20.02 L24.5 20.02 Q26 20.02 26 18.52 L26 18.28 Q26 16.78 24.5 16.78 L20.5 16.78 Q19 16.78 19 18.28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s ac" d="M4.92 37.07 Q3.26 38.51 4.71 40.17 L5.98 41.64 Q7.95 43.9 10.95 43.9 L41.8 43.9 Q44 43.9 44 41.7 L44 41.5 Q44 39.3 41.8 39.3 L12.57 39.3 Q10.05 39.3 8.39 37.4 L8.18 37.15 Q6.74 35.49 5.08 36.93 Z"/>
    <path class="s ac" d="M12 35 A2 2 0 0 1 16 35 L16 41 A2 2 0 0 1 12 41 Z"/>
    <path class="s ac" d="M32 35 A2 2 0 0 1 36 35 L36 41 A2 2 0 0 1 32 41 Z"/>
    </g>
    <g data-part="boot">
    <path class="s" d="M10 4 H25 V17 C31 18 41 20 41 28 V34 H7 V24 C9 18 10 12 10 4 Z"/>
    <path d="M19 12 L25 12 M19 18.4 L26 18.4"/>
    </g>
    </g>`,
  pen: { 0: "M5 37 L7 39.3 Q9 41.6 12.05 41.6 L44 41.6", 1: "M14 34.5 L14 41.5", 2: "M34 34.5 L34 41.5", 3: [36.8, 7.4] },
  parts: { all: null, blade: "all", boot: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 120, sfx: "skate" },
  ],
};
