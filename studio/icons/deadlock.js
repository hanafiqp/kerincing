// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "deadlock", label: "Deadlock", group: "Program flow", story: "After you. No, after you.", color: "#FF8A3D", accent: "#8B5CF6",
  body: "ui", size: 0.5,
  glass: { front: ["left"], back: ["wall", "right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M2.6 20.4 Q2.6 18 5 18 L7.6 18 Q10 18 10 15.6 L10 13.4 Q10 11 11.46 12.9 L18.54 22.1 Q20 24 18.54 25.9 L11.46 35.1 Q10 37 10 34.6 L10 32.4 Q10 30 7.6 30 L5 30 Q2.6 30 2.6 27.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M2.6 20.4 Q2.6 18 5 18 L7.6 18 Q10 18 10 15.6 L10 13.4 Q10 11 11.46 12.9 L18.54 22.1 Q20 24 18.54 25.9 L11.46 35.1 Q10 37 10 34.6 L10 32.4 Q10 30 7.6 30 L5 30 Q2.6 30 2.6 27.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="wall">
    <path class="sh" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 42 A2.3 2.3 0 0 1 21.7 42 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 42 A2.3 2.3 0 0 1 21.7 42 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M45.4 27.6 Q45.4 30 43 30 L40.4 30 Q38 30 38 32.4 L38 34.6 Q38 37 36.54 35.1 L29.46 25.9 Q28 24 29.46 22.1 L36.54 12.9 Q38 11 38 13.4 L38 15.6 Q38 18 40.4 18 L43 18 Q45.4 18 45.4 20.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M45.4 27.6 Q45.4 30 43 30 L40.4 30 Q38 30 38 32.4 L38 34.6 Q38 37 36.54 35.1 L29.46 25.9 Q28 24 29.46 22.1 L36.54 12.9 Q38 11 38 13.4 L38 15.6 Q38 18 40.4 18 L43 18 Q45.4 18 45.4 20.4 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M2.6 20.4 Q2.6 18 5 18 L7.6 18 Q10 18 10 15.6 L10 13.4 Q10 11 11.46 12.9 L18.54 22.1 Q20 24 18.54 25.9 L11.46 35.1 Q10 37 10 34.6 L10 32.4 Q10 30 7.6 30 L5 30 Q2.6 30 2.6 27.6 Z"/>
    <path d="M2.6 20.4 Q2.6 18 5 18 L7.6 18 Q10 18 10 15.6 L10 13.4 Q10 11 11.46 12.9 L18.54 22.1 Q20 24 18.54 25.9 L11.46 35.1 Q10 37 10 34.6 L10 32.4 Q10 30 7.6 30 L5 30 Q2.6 30 2.6 27.6 Z"/>
    </g>
    <g data-part="wall">
    <path class="gap" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 42 A2.3 2.3 0 0 1 21.7 42 Z"/>
    <path d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 42 A2.3 2.3 0 0 1 21.7 42 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M45.4 27.6 Q45.4 30 43 30 L40.4 30 Q38 30 38 32.4 L38 34.6 Q38 37 36.54 35.1 L29.46 25.9 Q28 24 29.46 22.1 L36.54 12.9 Q38 11 38 13.4 L38 15.6 Q38 18 40.4 18 L43 18 Q45.4 18 45.4 20.4 Z"/>
    <path d="M45.4 27.6 Q45.4 30 43 30 L40.4 30 Q38 30 38 32.4 L38 34.6 Q38 37 36.54 35.1 L29.46 25.9 Q28 24 29.46 22.1 L36.54 12.9 Q38 11 38 13.4 L38 15.6 Q38 18 40.4 18 L43 18 Q45.4 18 45.4 20.4 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M2.6 20.4 Q2.6 18 5 18 L7.6 18 Q10 18 10 15.6 L10 13.4 Q10 11 11.46 12.9 L18.54 22.1 Q20 24 18.54 25.9 L11.46 35.1 Q10 37 10 34.6 L10 32.4 Q10 30 7.6 30 L5 30 Q2.6 30 2.6 27.6 Z"/>
    </g>
    <g data-part="wall">
    <path class="s ac" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 42 A2.3 2.3 0 0 1 21.7 42 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M45.4 27.6 Q45.4 30 43 30 L40.4 30 Q38 30 38 32.4 L38 34.6 Q38 37 36.54 35.1 L29.46 25.9 Q28 24 29.46 22.1 L36.54 12.9 Q38 11 38 13.4 L38 15.6 Q38 18 40.4 18 L43 18 Q45.4 18 45.4 20.4 Z"/>
    </g>`,
  pen: { 0: [19.4, 6.2], 1: "M24 5.2 L24 42.8", 2: [57.8, 6.2] },
  parts: { left: null, wall: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [1.6, 0], hold: 50, sfx: "halt" },
    { verb: "slide", part: "right", by: [-1.6, 0], hold: 50, sfx: "none" },
  ],
};
