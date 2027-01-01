// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "minaret", label: "Minaret", group: "Faith", story: "Five times a day", color: "#16B8C4", accent: "#FFBE2E",
  body: "stone", size: 2,
  glass: { front: ["tower"], back: ["moon", "ring"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="moon">
    <path class="sh" d="M24.6 2.4 A4.4 4.4 0 1 0 28.4 7.4 A3.6 3.6 0 0 1 24.6 2.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24.6 2.4 A4.4 4.4 0 1 0 28.4 7.4 A3.6 3.6 0 0 1 24.6 2.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="tower">
    <path class="sh" d="M17 19 C17 14 24 13 24 10.6 C24 13 31 14 31 19 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M17 19 C17 14 24 13 24 10.6 C24 13 31 14 31 19 Z" fill="#16B8C4"/>
    <path class="sh" d="M19.6 24 H28.4 A1.6 1.6 0 0 1 30 25.6 V43 A1.6 1.6 0 0 1 28.4 44.6 H19.6 A1.6 1.6 0 0 1 18 43 V25.6 A1.6 1.6 0 0 1 19.6 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M19.6 24 H28.4 A1.6 1.6 0 0 1 30 25.6 V43 A1.6 1.6 0 0 1 28.4 44.6 H19.6 A1.6 1.6 0 0 1 18 43 V25.6 A1.6 1.6 0 0 1 19.6 24 Z" fill="#16B8C4"/>
    <path d="M24 32 L24 37" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M14 24.1 A2.5 2.5 0 0 1 14 19.1 L34 19.1 A2.5 2.5 0 0 1 34 24.1 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 24.1 A2.5 2.5 0 0 1 14 19.1 L34 19.1 A2.5 2.5 0 0 1 34 24.1 Z" fill="#FFBE2E"/>
    <path class="sh" d="M13 45.6 A2.2 2.2 0 0 1 13 41.2 L35 41.2 A2.2 2.2 0 0 1 35 45.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 45.6 A2.2 2.2 0 0 1 13 41.2 L35 41.2 A2.2 2.2 0 0 1 35 45.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="moon">
    <path class="gap" d="M24.6 2.4 A4.4 4.4 0 1 0 28.4 7.4 A3.6 3.6 0 0 1 24.6 2.4 Z"/>
    <path d="M24.6 2.4 A4.4 4.4 0 1 0 28.4 7.4 A3.6 3.6 0 0 1 24.6 2.4 Z"/>
    </g>
    <g data-part="tower">
    <path class="gap" d="M17 19 C17 14 24 13 24 10.6 C24 13 31 14 31 19 Z"/>
    <path d="M17 19 C17 14 24 13 24 10.6 C24 13 31 14 31 19 Z"/>
    <path class="gap" d="M19.6 24 H28.4 A1.6 1.6 0 0 1 30 25.6 V43 A1.6 1.6 0 0 1 28.4 44.6 H19.6 A1.6 1.6 0 0 1 18 43 V25.6 A1.6 1.6 0 0 1 19.6 24 Z"/>
    <path d="M19.6 24 H28.4 A1.6 1.6 0 0 1 30 25.6 V43 A1.6 1.6 0 0 1 28.4 44.6 H19.6 A1.6 1.6 0 0 1 18 43 V25.6 A1.6 1.6 0 0 1 19.6 24 Z"/>
    <path class="ko" d="M23.87 32 Q22.27 32 22.27 33.6 L22.27 35.4 Q22.27 37 23.87 37 L24.13 37 Q25.73 37 25.73 35.4 L25.73 33.6 Q25.73 32 24.13 32 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M14 24.1 A2.5 2.5 0 0 1 14 19.1 L34 19.1 A2.5 2.5 0 0 1 34 24.1 Z"/>
    <path d="M14 24.1 A2.5 2.5 0 0 1 14 19.1 L34 19.1 A2.5 2.5 0 0 1 34 24.1 Z"/>
    <path class="gap" d="M13 45.6 A2.2 2.2 0 0 1 13 41.2 L35 41.2 A2.2 2.2 0 0 1 35 45.6 Z"/>
    <path d="M13 45.6 A2.2 2.2 0 0 1 13 41.2 L35 41.2 A2.2 2.2 0 0 1 35 45.6 Z"/>
    </g>`,
  line: `
    <g data-part="moon">
    <path class="s ac" d="M24.6 2.4 A4.4 4.4 0 1 0 28.4 7.4 A3.6 3.6 0 0 1 24.6 2.4 Z"/>
    </g>
    <g data-part="tower">
    <path class="s" d="M17 19 C17 14 24 13 24 10.6 C24 13 31 14 31 19 Z"/>
    <path class="s" d="M19.6 24 H28.4 A1.6 1.6 0 0 1 30 25.6 V43 A1.6 1.6 0 0 1 28.4 44.6 H19.6 A1.6 1.6 0 0 1 18 43 V25.6 A1.6 1.6 0 0 1 19.6 24 Z"/>
    <path d="M24 32 L24 37"/>
    </g>
    <g data-part="ring">
    <path class="s ac" d="M14 24.1 A2.5 2.5 0 0 1 14 19.1 L34 19.1 A2.5 2.5 0 0 1 34 24.1 Z"/>
    <path class="s ac" d="M13 45.6 A2.2 2.2 0 0 1 13 41.2 L35 41.2 A2.2 2.2 0 0 1 35 45.6 Z"/>
    </g>`,
  pen: { 2: [14.6, 6.2], 4: "M13 21.6 L35 21.6", 5: "M12.3 43.4 L35.7 43.4" },
  parts: { moon: null, tower: null, ring: null },
  motion: [
    { verb: "pop", part: "moon", scale: 1.14, sfx: "reed" },
  ],
};
