// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hands-pray", label: "Hands pray", group: "Hands", story: "Palms press together", color: "#FFB067", accent: "#8B5CF6",
  body: "creature", size: 0.6,
  glass: { front: ["left", "right"], back: ["cuffs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M22.6 5 A2.6 2.6 0 0 0 17.6 5.4 L13.6 21 L8 31.4 L17 42 L22.6 36 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M22.6 5 A2.6 2.6 0 0 0 17.6 5.4 L13.6 21 L8 31.4 L17 42 L22.6 36 Z" fill="#FFB067"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M25.4 5 A2.6 2.6 0 0 1 30.4 5.4 L34.4 21 L40 31.4 L31 42 L25.4 36 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M25.4 5 A2.6 2.6 0 0 1 30.4 5.4 L34.4 21 L40 31.4 L31 42 L25.4 36 Z" fill="#FFB067"/>
    </g>
    <g data-part="cuffs">
    <path class="sh" d="M4.66 35.2 Q3.6 34 4.83 32.98 L7.17 31.02 Q8.4 30 9.44 31.21 L17.36 40.39 Q18.4 41.6 17.15 42.59 L14.85 44.41 Q13.6 45.4 12.54 44.2 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4.66 35.2 Q3.6 34 4.83 32.98 L7.17 31.02 Q8.4 30 9.44 31.21 L17.36 40.39 Q18.4 41.6 17.15 42.59 L14.85 44.41 Q13.6 45.4 12.54 44.2 Z" fill="#8B5CF6"/>
    <path class="sh" d="M43.34 35.2 Q44.4 34 43.17 32.98 L40.83 31.02 Q39.6 30 38.56 31.21 L30.64 40.39 Q29.6 41.6 30.85 42.59 L33.15 44.41 Q34.4 45.4 35.46 44.2 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M43.34 35.2 Q44.4 34 43.17 32.98 L40.83 31.02 Q39.6 30 38.56 31.21 L30.64 40.39 Q29.6 41.6 30.85 42.59 L33.15 44.41 Q34.4 45.4 35.46 44.2 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M22.6 5 A2.6 2.6 0 0 0 17.6 5.4 L13.6 21 L8 31.4 L17 42 L22.6 36 Z"/>
    <path d="M22.6 5 A2.6 2.6 0 0 0 17.6 5.4 L13.6 21 L8 31.4 L17 42 L22.6 36 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M25.4 5 A2.6 2.6 0 0 1 30.4 5.4 L34.4 21 L40 31.4 L31 42 L25.4 36 Z"/>
    <path d="M25.4 5 A2.6 2.6 0 0 1 30.4 5.4 L34.4 21 L40 31.4 L31 42 L25.4 36 Z"/>
    </g>
    <g data-part="cuffs">
    <path class="gap" d="M4.66 35.2 Q3.6 34 4.83 32.98 L7.17 31.02 Q8.4 30 9.44 31.21 L17.36 40.39 Q18.4 41.6 17.15 42.59 L14.85 44.41 Q13.6 45.4 12.54 44.2 Z"/>
    <path d="M4.66 35.2 Q3.6 34 4.83 32.98 L7.17 31.02 Q8.4 30 9.44 31.21 L17.36 40.39 Q18.4 41.6 17.15 42.59 L14.85 44.41 Q13.6 45.4 12.54 44.2 Z"/>
    <path class="gap" d="M43.34 35.2 Q44.4 34 43.17 32.98 L40.83 31.02 Q39.6 30 38.56 31.21 L30.64 40.39 Q29.6 41.6 30.85 42.59 L33.15 44.41 Q34.4 45.4 35.46 44.2 Z"/>
    <path d="M43.34 35.2 Q44.4 34 43.17 32.98 L40.83 31.02 Q39.6 30 38.56 31.21 L30.64 40.39 Q29.6 41.6 30.85 42.59 L33.15 44.41 Q34.4 45.4 35.46 44.2 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M22.6 5 A2.6 2.6 0 0 0 17.6 5.4 L13.6 21 L8 31.4 L17 42 L22.6 36 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M25.4 5 A2.6 2.6 0 0 1 30.4 5.4 L34.4 21 L40 31.4 L31 42 L25.4 36 Z"/>
    </g>
    <g data-part="cuffs">
    <path class="s ac" d="M4.66 35.2 Q3.6 34 4.83 32.98 L7.17 31.02 Q8.4 30 9.44 31.21 L17.36 40.39 Q18.4 41.6 17.15 42.59 L14.85 44.41 Q13.6 45.4 12.54 44.2 Z"/>
    <path class="s ac" d="M43.34 35.2 Q44.4 34 43.17 32.98 L40.83 31.02 Q39.6 30 38.56 31.21 L30.64 40.39 Q29.6 41.6 30.85 42.59 L33.15 44.41 Q34.4 45.4 35.46 44.2 Z"/>
    </g>`,
  pen: { 0: [9.8, 6.4], 1: [18.8, 6.4] },
  parts: { left: null, right: null, cuffs: null },
  motion: [
    { verb: "slide", part: "left", by: [1.4, 0], hold: 50, material: "soft" },
    { verb: "slide", part: "right", by: [-1.4, 0], hold: 50, sfx: "none" },
  ],
};
