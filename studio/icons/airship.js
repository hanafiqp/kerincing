// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "airship", label: "Airship", group: "Aircraft", story: "Drifts over the city", color: "#8B5CF6", accent: "#FF8A3D",
  body: "cloth", size: 6,
  glass: { front: ["hull"], back: ["cabin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cabin">
    <path class="sh" d="M19 30 H29 A3 3 0 0 1 32 33 V36 A3 3 0 0 1 29 39 H19 A3 3 0 0 1 16 36 V33 A3 3 0 0 1 19 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 30 H29 A3 3 0 0 1 32 33 V36 A3 3 0 0 1 29 39 H19 A3 3 0 0 1 16 36 V33 A3 3 0 0 1 19 30 Z" fill="#FF8A3D"/>
    <path class="sh" d="M41 12 L45.4 8 V33 L41 29 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M41 12 L45.4 8 V33 L41 29 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M3 20.6 C5 12 13 7.4 23 7.4 C33 7.4 41 13 43 20.6 C41 28 33 33.6 23 33.6 C13 33.6 5 29 3 20.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3 20.6 C5 12 13 7.4 23 7.4 C33 7.4 41 13 43 20.6 C41 28 33 33.6 23 33.6 C13 33.6 5 29 3 20.6 Z" fill="#8B5CF6"/>
    <path d="M5 20.6 L41 20.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cabin">
    <path class="gap" d="M19 30 H29 A3 3 0 0 1 32 33 V36 A3 3 0 0 1 29 39 H19 A3 3 0 0 1 16 36 V33 A3 3 0 0 1 19 30 Z"/>
    <path d="M19 30 H29 A3 3 0 0 1 32 33 V36 A3 3 0 0 1 29 39 H19 A3 3 0 0 1 16 36 V33 A3 3 0 0 1 19 30 Z"/>
    <path class="gap" d="M41 12 L45.4 8 V33 L41 29 Z"/>
    <path d="M41 12 L45.4 8 V33 L41 29 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M3 20.6 C5 12 13 7.4 23 7.4 C33 7.4 41 13 43 20.6 C41 28 33 33.6 23 33.6 C13 33.6 5 29 3 20.6 Z"/>
    <path d="M3 20.6 C5 12 13 7.4 23 7.4 C33 7.4 41 13 43 20.6 C41 28 33 33.6 23 33.6 C13 33.6 5 29 3 20.6 Z"/>
    <path class="ko" d="M5 20.7 Q5 22 6.3 22 L39.7 22 Q41 22 41 20.7 L41 20.5 Q41 19.2 39.7 19.2 L6.3 19.2 Q5 19.2 5 20.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cabin">
    <path class="s ac" d="M19 30 H29 A3 3 0 0 1 32 33 V36 A3 3 0 0 1 29 39 H19 A3 3 0 0 1 16 36 V33 A3 3 0 0 1 19 30 Z"/>
    <path class="s ac" d="M41 12 L45.4 8 V33 L41 29 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M3 20.6 C5 12 13 7.4 23 7.4 C33 7.4 41 13 43 20.6 C41 28 33 33.6 23 33.6 C13 33.6 5 29 3 20.6 Z"/>
    <path d="M5 20.6 L41 20.6"/>
    </g>
    </g>`,
  pen: { 1: "M43.2 9.3 L43.2 31.7", 2: [32, 7.2] },
  parts: { all: null, cabin: "all", hull: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 0], hold: 220, sfx: "motor" },
  ],
};
