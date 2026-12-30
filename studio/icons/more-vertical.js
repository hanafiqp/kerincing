// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "more-vertical", label: "More vertical", group: "Basics", story: "Dots bounce from top to bottom", color: "#5865F2",
  body: "ui", size: 0.7,
  glass: { front: ["dot1", "dot2", "dot3"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dot1">
    <path class="sh" d="M18.6 9.6 A5.4 5.4 0 1 0 29.4 9.6 A5.4 5.4 0 1 0 18.6 9.6 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M18.6 9.6 A5.4 5.4 0 1 0 29.4 9.6 A5.4 5.4 0 1 0 18.6 9.6 Z" fill="#5865F2"/>
    </g>
    <g data-part="dot2">
    <path class="sh" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#5865F2"/>
    </g>
    <g data-part="dot3">
    <path class="sh" d="M18.6 38.4 A5.4 5.4 0 1 0 29.4 38.4 A5.4 5.4 0 1 0 18.6 38.4 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M18.6 38.4 A5.4 5.4 0 1 0 29.4 38.4 A5.4 5.4 0 1 0 18.6 38.4 Z" fill="#5865F2"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dot1">
    <path class="gap" d="M18.6 9.6 A5.4 5.4 0 1 0 29.4 9.6 A5.4 5.4 0 1 0 18.6 9.6 Z"/>
    <path d="M18.6 9.6 A5.4 5.4 0 1 0 29.4 9.6 A5.4 5.4 0 1 0 18.6 9.6 Z"/>
    </g>
    <g data-part="dot2">
    <path class="gap" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>
    <g data-part="dot3">
    <path class="gap" d="M18.6 38.4 A5.4 5.4 0 1 0 29.4 38.4 A5.4 5.4 0 1 0 18.6 38.4 Z"/>
    <path d="M18.6 38.4 A5.4 5.4 0 1 0 29.4 38.4 A5.4 5.4 0 1 0 18.6 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="dot1">
    <path class="s" d="M18.6 9.6 A5.4 5.4 0 1 0 29.4 9.6 A5.4 5.4 0 1 0 18.6 9.6 Z"/>
    </g>
    <g data-part="dot2">
    <path class="s" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>
    <g data-part="dot3">
    <path class="s" d="M18.6 38.4 A5.4 5.4 0 1 0 29.4 38.4 A5.4 5.4 0 1 0 18.6 38.4 Z"/>
    </g>`,
  pen: {},
  parts: { dot1: null, dot2: null, dot3: null },
  motion: [
    { verb: "slide", part: "dot1", by: [4, 0], hold: 20, delay: 0, sfx: "dots" },
    { verb: "slide", part: "dot2", by: [4, 0], hold: 20, delay: 90, sfx: "none" },
    { verb: "slide", part: "dot3", by: [4, 0], hold: 20, delay: 180, sfx: "none" },
  ],
};
