// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-3x2", label: "Grid 3x2", group: "Layout", story: "A tile pops", color: "#FF6FA5", accent: "#FFB52E",
  body: "ui", size: 0.7,
  glass: { front: ["rest"], back: ["one"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rest">
    <path class="sh" d="M7 4 H12.07 A3 3 0 0 1 15.07 7 V19.3 A3 3 0 0 1 12.07 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M7 4 H12.07 A3 3 0 0 1 15.07 7 V19.3 A3 3 0 0 1 12.07 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z" fill="#FF6FA5"/>
    <path class="sh" d="M35.93 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H35.93 A3 3 0 0 1 32.93 19.3 V7 A3 3 0 0 1 35.93 4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M35.93 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H35.93 A3 3 0 0 1 32.93 19.3 V7 A3 3 0 0 1 35.93 4 Z" fill="#FF6FA5"/>
    <path class="sh" d="M7 25.7 H12.07 A3 3 0 0 1 15.07 28.7 V41 A3 3 0 0 1 12.07 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M7 25.7 H12.07 A3 3 0 0 1 15.07 28.7 V41 A3 3 0 0 1 12.07 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z" fill="#FF6FA5"/>
    <path class="sh" d="M21.47 25.7 H26.53 A3 3 0 0 1 29.53 28.7 V41 A3 3 0 0 1 26.53 44 H21.47 A3 3 0 0 1 18.47 41 V28.7 A3 3 0 0 1 21.47 25.7 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M21.47 25.7 H26.53 A3 3 0 0 1 29.53 28.7 V41 A3 3 0 0 1 26.53 44 H21.47 A3 3 0 0 1 18.47 41 V28.7 A3 3 0 0 1 21.47 25.7 Z" fill="#FF6FA5"/>
    <path class="sh" d="M35.93 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H35.93 A3 3 0 0 1 32.93 41 V28.7 A3 3 0 0 1 35.93 25.7 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M35.93 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H35.93 A3 3 0 0 1 32.93 41 V28.7 A3 3 0 0 1 35.93 25.7 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M21.47 4 H26.53 A3 3 0 0 1 29.53 7 V19.3 A3 3 0 0 1 26.53 22.3 H21.47 A3 3 0 0 1 18.47 19.3 V7 A3 3 0 0 1 21.47 4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M21.47 4 H26.53 A3 3 0 0 1 29.53 7 V19.3 A3 3 0 0 1 26.53 22.3 H21.47 A3 3 0 0 1 18.47 19.3 V7 A3 3 0 0 1 21.47 4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rest">
    <path class="gap" d="M7 4 H12.07 A3 3 0 0 1 15.07 7 V19.3 A3 3 0 0 1 12.07 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path d="M7 4 H12.07 A3 3 0 0 1 15.07 7 V19.3 A3 3 0 0 1 12.07 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="gap" d="M35.93 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H35.93 A3 3 0 0 1 32.93 19.3 V7 A3 3 0 0 1 35.93 4 Z"/>
    <path d="M35.93 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H35.93 A3 3 0 0 1 32.93 19.3 V7 A3 3 0 0 1 35.93 4 Z"/>
    <path class="gap" d="M7 25.7 H12.07 A3 3 0 0 1 15.07 28.7 V41 A3 3 0 0 1 12.07 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    <path d="M7 25.7 H12.07 A3 3 0 0 1 15.07 28.7 V41 A3 3 0 0 1 12.07 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    <path class="gap" d="M21.47 25.7 H26.53 A3 3 0 0 1 29.53 28.7 V41 A3 3 0 0 1 26.53 44 H21.47 A3 3 0 0 1 18.47 41 V28.7 A3 3 0 0 1 21.47 25.7 Z"/>
    <path d="M21.47 25.7 H26.53 A3 3 0 0 1 29.53 28.7 V41 A3 3 0 0 1 26.53 44 H21.47 A3 3 0 0 1 18.47 41 V28.7 A3 3 0 0 1 21.47 25.7 Z"/>
    <path class="gap" d="M35.93 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H35.93 A3 3 0 0 1 32.93 41 V28.7 A3 3 0 0 1 35.93 25.7 Z"/>
    <path d="M35.93 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H35.93 A3 3 0 0 1 32.93 41 V28.7 A3 3 0 0 1 35.93 25.7 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M21.47 4 H26.53 A3 3 0 0 1 29.53 7 V19.3 A3 3 0 0 1 26.53 22.3 H21.47 A3 3 0 0 1 18.47 19.3 V7 A3 3 0 0 1 21.47 4 Z"/>
    <path d="M21.47 4 H26.53 A3 3 0 0 1 29.53 7 V19.3 A3 3 0 0 1 26.53 22.3 H21.47 A3 3 0 0 1 18.47 19.3 V7 A3 3 0 0 1 21.47 4 Z"/>
    </g>`,
  line: `
    <g data-part="rest">
    <path class="s" d="M7 4 H12.07 A3 3 0 0 1 15.07 7 V19.3 A3 3 0 0 1 12.07 22.3 H7 A3 3 0 0 1 4 19.3 V7 A3 3 0 0 1 7 4 Z"/>
    <path class="s" d="M35.93 4 H41 A3 3 0 0 1 44 7 V19.3 A3 3 0 0 1 41 22.3 H35.93 A3 3 0 0 1 32.93 19.3 V7 A3 3 0 0 1 35.93 4 Z"/>
    <path class="s" d="M7 25.7 H12.07 A3 3 0 0 1 15.07 28.7 V41 A3 3 0 0 1 12.07 44 H7 A3 3 0 0 1 4 41 V28.7 A3 3 0 0 1 7 25.7 Z"/>
    <path class="s" d="M21.47 25.7 H26.53 A3 3 0 0 1 29.53 28.7 V41 A3 3 0 0 1 26.53 44 H21.47 A3 3 0 0 1 18.47 41 V28.7 A3 3 0 0 1 21.47 25.7 Z"/>
    <path class="s" d="M35.93 25.7 H41 A3 3 0 0 1 44 28.7 V41 A3 3 0 0 1 41 44 H35.93 A3 3 0 0 1 32.93 41 V28.7 A3 3 0 0 1 35.93 25.7 Z"/>
    </g>
    <g data-part="one">
    <path class="s ac" d="M21.47 4 H26.53 A3 3 0 0 1 29.53 7 V19.3 A3 3 0 0 1 26.53 22.3 H21.47 A3 3 0 0 1 18.47 19.3 V7 A3 3 0 0 1 21.47 4 Z"/>
    </g>`,
  pen: { 0: [1.4, 5.6], 1: [11.6, 5.6] },
  parts: { rest: null, one: null },
  motion: [
    { verb: "pop", part: "one", scale: 1.2, sfx: "dots" },
  ],
};
