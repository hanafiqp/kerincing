// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "galaxy", label: "Galaxy", group: "Space", story: "Turns slowly", color: "#8B5CF6", accent: "#FFD35C",
  body: "glass", size: 5,
  glass: { front: ["arms"], back: ["core", "dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arms">
    <path class="sh" d="M24 17 C32 14.6 39.4 20 40 27 C43.4 15 34 3.6 21 4.6 C28.6 6.4 31 11 24 17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 17 C32 14.6 39.4 20 40 27 C43.4 15 34 3.6 21 4.6 C28.6 6.4 31 11 24 17 Z" fill="#8B5CF6"/>
    <path class="sh" d="M24 31 C16 33.4 8.6 28 8 21 C4.6 33 14 44.4 27 43.4 C19.4 41.6 17 37 24 31 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 31 C16 33.4 8.6 28 8 21 C4.6 33 14 44.4 27 43.4 C19.4 41.6 17 37 24 31 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="core">
    <path class="sh" d="M16.4 24 A7.6 7.6 0 1 0 31.6 24 A7.6 7.6 0 1 0 16.4 24 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M16.4 24 A7.6 7.6 0 1 0 31.6 24 A7.6 7.6 0 1 0 16.4 24 Z" fill="#FFD35C"/>
    </g>
    <g data-part="dots">
    <path class="sh" d="M6.4 9.6 A2.6 2.6 0 1 0 11.6 9.6 A2.6 2.6 0 1 0 6.4 9.6 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M6.4 9.6 A2.6 2.6 0 1 0 11.6 9.6 A2.6 2.6 0 1 0 6.4 9.6 Z" fill="#FFD35C"/>
    <path class="sh" d="M37 38.6 A2.6 2.6 0 1 0 42.2 38.6 A2.6 2.6 0 1 0 37 38.6 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M37 38.6 A2.6 2.6 0 1 0 42.2 38.6 A2.6 2.6 0 1 0 37 38.6 Z" fill="#FFD35C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arms">
    <path class="gap" d="M24 17 C32 14.6 39.4 20 40 27 C43.4 15 34 3.6 21 4.6 C28.6 6.4 31 11 24 17 Z"/>
    <path d="M24 17 C32 14.6 39.4 20 40 27 C43.4 15 34 3.6 21 4.6 C28.6 6.4 31 11 24 17 Z"/>
    <path class="gap" d="M24 31 C16 33.4 8.6 28 8 21 C4.6 33 14 44.4 27 43.4 C19.4 41.6 17 37 24 31 Z"/>
    <path d="M24 31 C16 33.4 8.6 28 8 21 C4.6 33 14 44.4 27 43.4 C19.4 41.6 17 37 24 31 Z"/>
    </g>
    <g data-part="core">
    <path class="gap" d="M16.4 24 A7.6 7.6 0 1 0 31.6 24 A7.6 7.6 0 1 0 16.4 24 Z"/>
    <path d="M16.4 24 A7.6 7.6 0 1 0 31.6 24 A7.6 7.6 0 1 0 16.4 24 Z"/>
    </g>
    <g data-part="dots">
    <path class="gap" d="M6.4 9.6 A2.6 2.6 0 1 0 11.6 9.6 A2.6 2.6 0 1 0 6.4 9.6 Z"/>
    <path d="M6.4 9.6 A2.6 2.6 0 1 0 11.6 9.6 A2.6 2.6 0 1 0 6.4 9.6 Z"/>
    <path class="gap" d="M37 38.6 A2.6 2.6 0 1 0 42.2 38.6 A2.6 2.6 0 1 0 37 38.6 Z"/>
    <path d="M37 38.6 A2.6 2.6 0 1 0 42.2 38.6 A2.6 2.6 0 1 0 37 38.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arms">
    <path class="s" d="M24 17 C32 14.6 39.4 20 40 27 C43.4 15 34 3.6 21 4.6 C28.6 6.4 31 11 24 17 Z"/>
    <path class="s" d="M24 31 C16 33.4 8.6 28 8 21 C4.6 33 14 44.4 27 43.4 C19.4 41.6 17 37 24 31 Z"/>
    </g>
    <g data-part="core">
    <path class="s ac" d="M16.4 24 A7.6 7.6 0 1 0 31.6 24 A7.6 7.6 0 1 0 16.4 24 Z"/>
    </g>
    <g data-part="dots">
    <path class="s ac" d="M6.4 9.6 A2.6 2.6 0 1 0 11.6 9.6 A2.6 2.6 0 1 0 6.4 9.6 Z"/>
    <path class="s ac" d="M37 38.6 A2.6 2.6 0 1 0 42.2 38.6 A2.6 2.6 0 1 0 37 38.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 5.7], 1: [41.6, 5.7] },
  parts: { all: null, arms: "all", core: "all", dots: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 1300, sfx: "strum" },
  ],
};
