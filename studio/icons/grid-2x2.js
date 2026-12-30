// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-2x2", label: "Grid 2x2", group: "Layout", story: "One tile pops", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 0.7,
  glass: { front: ["rest"], back: ["one"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rest">
    <path class="sh" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V19.3 A3 3 0 0 1 19.3 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V19.3 A3 3 0 0 1 19.3 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z" fill="#5B7CFF"/>
    <path class="sh" d="M28.7 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H28.7 A3 3 0 0 1 25.7 19.3 V7 A3 3 0 0 1 28.7 4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M28.7 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H28.7 A3 3 0 0 1 25.7 19.3 V7 A3 3 0 0 1 28.7 4 Z" fill="#5B7CFF"/>
    <path class="sh" d="M7 25.7 H19.3 A3 3 0 0 1 22.3 28.7 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M7 25.7 H19.3 A3 3 0 0 1 22.3 28.7 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M28.7 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V28.7 A3 3 0 0 1 28.7 25.7 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M28.7 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V28.7 A3 3 0 0 1 28.7 25.7 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rest">
    <path class="gap" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V19.3 A3 3 0 0 1 19.3 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V19.3 A3 3 0 0 1 19.3 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="gap" d="M28.7 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H28.7 A3 3 0 0 1 25.7 19.3 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path d="M28.7 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H28.7 A3 3 0 0 1 25.7 19.3 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path class="gap" d="M7 25.7 H19.3 A3 3 0 0 1 22.3 28.7 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    <path d="M7 25.7 H19.3 A3 3 0 0 1 22.3 28.7 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M28.7 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V28.7 A3 3 0 0 1 28.7 25.7 Z"/>
    <path d="M28.7 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V28.7 A3 3 0 0 1 28.7 25.7 Z"/>
    </g>`,
  line: `
    <g data-part="rest">
    <path class="s" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V19.3 A3 3 0 0 1 19.3 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="s" d="M28.7 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H28.7 A3 3 0 0 1 25.7 19.3 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path class="s" d="M7 25.7 H19.3 A3 3 0 0 1 22.3 28.7 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    </g>
    <g data-part="one">
    <path class="s ac" d="M28.7 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V28.7 A3 3 0 0 1 28.7 25.7 Z"/>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: [18.8, 6.2] },
  parts: { rest: null, one: null },
  motion: [
    { verb: "pop", part: "one", scale: 1.2, sfx: "dots" },
  ],
};
