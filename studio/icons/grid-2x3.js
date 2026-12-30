// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-2x3", label: "Grid 2x3", group: "Layout", story: "A tile pops", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 0.7,
  glass: { front: ["rest"], back: ["one"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rest">
    <path class="sh" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V12.07 A3 3 0 0 1 19.3 15.07 H7 A3 3 0 0 1 4 12.07 V7 A3 3 0 0 1 7 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V12.07 A3 3 0 0 1 19.3 15.07 H7 A3 3 0 0 1 4 12.07 V7 A3 3 0 0 1 7 4 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.7 4 H41 A3 3 0 0 1 44 7 V12.07 A3 3 0 0 1 41 15.07 H28.7 A3 3 0 0 1 25.7 12.07 V7 A3 3 0 0 1 28.7 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.7 4 H41 A3 3 0 0 1 44 7 V12.07 A3 3 0 0 1 41 15.07 H28.7 A3 3 0 0 1 25.7 12.07 V7 A3 3 0 0 1 28.7 4 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.7 18.47 H41 A3 3 0 0 1 44 21.47 V26.53 A3 3 0 0 1 41 29.53 H28.7 A3 3 0 0 1 25.7 26.53 V21.47 A3 3 0 0 1 28.7 18.47 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.7 18.47 H41 A3 3 0 0 1 44 21.47 V26.53 A3 3 0 0 1 41 29.53 H28.7 A3 3 0 0 1 25.7 26.53 V21.47 A3 3 0 0 1 28.7 18.47 Z" fill="#16B8C4"/>
    <path class="sh" d="M7 32.93 H19.3 A3 3 0 0 1 22.3 35.93 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V35.93 A3 3 0 0 1 7 32.93 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7 32.93 H19.3 A3 3 0 0 1 22.3 35.93 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V35.93 A3 3 0 0 1 7 32.93 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.7 32.93 H41 A3 3 0 0 1 44 35.93 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V35.93 A3 3 0 0 1 28.7 32.93 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.7 32.93 H41 A3 3 0 0 1 44 35.93 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V35.93 A3 3 0 0 1 28.7 32.93 Z" fill="#16B8C4"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M7 18.47 H19.3 A3 3 0 0 1 22.3 21.47 V26.53 A3 3 0 0 1 19.3 29.53 H7 A3 3 0 0 1 4 26.53 V21.47 A3 3 0 0 1 7 18.47 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M7 18.47 H19.3 A3 3 0 0 1 22.3 21.47 V26.53 A3 3 0 0 1 19.3 29.53 H7 A3 3 0 0 1 4 26.53 V21.47 A3 3 0 0 1 7 18.47 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rest">
    <path class="gap" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V12.07 A3 3 0 0 1 19.3 15.07 H7 A3 3 0 0 1 4 12.07 V7 A3 3 0 0 1 7 4 Z"/>
    <path d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V12.07 A3 3 0 0 1 19.3 15.07 H7 A3 3 0 0 1 4 12.07 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="gap" d="M28.7 4 H41 A3 3 0 0 1 44 7 V12.07 A3 3 0 0 1 41 15.07 H28.7 A3 3 0 0 1 25.7 12.07 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path d="M28.7 4 H41 A3 3 0 0 1 44 7 V12.07 A3 3 0 0 1 41 15.07 H28.7 A3 3 0 0 1 25.7 12.07 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path class="gap" d="M28.7 18.47 H41 A3 3 0 0 1 44 21.47 V26.53 A3 3 0 0 1 41 29.53 H28.7 A3 3 0 0 1 25.7 26.53 V21.47 A3 3 0 0 1 28.7 18.47 Z"/>
    <path d="M28.7 18.47 H41 A3 3 0 0 1 44 21.47 V26.53 A3 3 0 0 1 41 29.53 H28.7 A3 3 0 0 1 25.7 26.53 V21.47 A3 3 0 0 1 28.7 18.47 Z"/>
    <path class="gap" d="M7 32.93 H19.3 A3 3 0 0 1 22.3 35.93 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V35.93 A3 3 0 0 1 7 32.93 Z"/>
    <path d="M7 32.93 H19.3 A3 3 0 0 1 22.3 35.93 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V35.93 A3 3 0 0 1 7 32.93 Z"/>
    <path class="gap" d="M28.7 32.93 H41 A3 3 0 0 1 44 35.93 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V35.93 A3 3 0 0 1 28.7 32.93 Z"/>
    <path d="M28.7 32.93 H41 A3 3 0 0 1 44 35.93 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V35.93 A3 3 0 0 1 28.7 32.93 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M7 18.47 H19.3 A3 3 0 0 1 22.3 21.47 V26.53 A3 3 0 0 1 19.3 29.53 H7 A3 3 0 0 1 4 26.53 V21.47 A3 3 0 0 1 7 18.47 Z"/>
    <path d="M7 18.47 H19.3 A3 3 0 0 1 22.3 21.47 V26.53 A3 3 0 0 1 19.3 29.53 H7 A3 3 0 0 1 4 26.53 V21.47 A3 3 0 0 1 7 18.47 Z"/>
    </g>`,
  line: `
    <g data-part="rest">
    <path class="s" d="M7 4 H19.3 A3 3 0 0 1 22.3 7 V12.07 A3 3 0 0 1 19.3 15.07 H7 A3 3 0 0 1 4 12.07 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="s" d="M28.7 4 H41 A3 3 0 0 1 44 7 V12.07 A3 3 0 0 1 41 15.07 H28.7 A3 3 0 0 1 25.7 12.07 V7 A3 3 0 0 1 28.7 4 Z"/>
    <path class="s" d="M28.7 18.47 H41 A3 3 0 0 1 44 21.47 V26.53 A3 3 0 0 1 41 29.53 H28.7 A3 3 0 0 1 25.7 26.53 V21.47 A3 3 0 0 1 28.7 18.47 Z"/>
    <path class="s" d="M7 32.93 H19.3 A3 3 0 0 1 22.3 35.93 V41 A3 3 0 0 1 19.3 44 H7 A3 3 0 0 1 4 41 V35.93 A3 3 0 0 1 7 32.93 Z"/>
    <path class="s" d="M28.7 32.93 H41 A3 3 0 0 1 44 35.93 V41 A3 3 0 0 1 41 44 H28.7 A3 3 0 0 1 25.7 41 V35.93 A3 3 0 0 1 28.7 32.93 Z"/>
    </g>
    <g data-part="one">
    <path class="s ac" d="M7 18.47 H19.3 A3 3 0 0 1 22.3 21.47 V26.53 A3 3 0 0 1 19.3 29.53 H7 A3 3 0 0 1 4 26.53 V21.47 A3 3 0 0 1 7 18.47 Z"/>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: [4.4, 6.2] },
  parts: { rest: null, one: null },
  motion: [
    { verb: "pop", part: "one", scale: 1.2, sfx: "dots" },
  ],
};
