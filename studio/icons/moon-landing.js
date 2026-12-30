// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-landing", label: "Moon landing", group: "Space", story: "Lands and plants a flag", color: "#8FA0BF", accent: "#FF5263",
  body: "stone", size: 2,
  glass: { front: ["ground"], back: ["flag"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ground">
    <path class="sh" d="M3 45 C5 34 14 29.6 24 29.6 C34 29.6 43 34 45 45 Z" fill="#6e7c9a" transform="translate(0 1.6)"/>
    <path d="M3 45 C5 34 14 29.6 24 29.6 C34 29.6 43 34 45 45 Z" fill="#8FA0BF"/>
    </g>
    <g data-part="flag">
    <path class="sh" d="M23.8 32 A1.8 1.8 0 0 1 20.2 32 L20.2 6 A1.8 1.8 0 0 1 23.8 6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M23.8 32 A1.8 1.8 0 0 1 20.2 32 L20.2 6 A1.8 1.8 0 0 1 23.8 6 Z" fill="#FF5263"/>
    <path class="sh" d="M22.6 5 H38 A2 2 0 0 1 39.6 8.2 L36.6 12 L39.6 15.8 A2 2 0 0 1 38 19 H22.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.6 5 H38 A2 2 0 0 1 39.6 8.2 L36.6 12 L39.6 15.8 A2 2 0 0 1 38 19 H22.6 Z" fill="#FF5263"/>
    </g>
    <g data-part="crater">
    <circle cx="12" cy="40" r="2.4" fill="#6e7c9a"/>
    <circle cx="32" cy="37" r="2" fill="#6e7c9a"/>
    <circle cx="36.6" cy="42" r="1.8" fill="#6e7c9a"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ground">
    <path class="gap" d="M3 45 C5 34 14 29.6 24 29.6 C34 29.6 43 34 45 45 Z"/>
    <path d="M3 45 C5 34 14 29.6 24 29.6 C34 29.6 43 34 45 45 Z"/>
    </g>
    <g data-part="flag">
    <path class="gap" d="M23.8 32 A1.8 1.8 0 0 1 20.2 32 L20.2 6 A1.8 1.8 0 0 1 23.8 6 Z"/>
    <path d="M23.8 32 A1.8 1.8 0 0 1 20.2 32 L20.2 6 A1.8 1.8 0 0 1 23.8 6 Z"/>
    <path class="gap" d="M22.6 5 H38 A2 2 0 0 1 39.6 8.2 L36.6 12 L39.6 15.8 A2 2 0 0 1 38 19 H22.6 Z"/>
    <path d="M22.6 5 H38 A2 2 0 0 1 39.6 8.2 L36.6 12 L39.6 15.8 A2 2 0 0 1 38 19 H22.6 Z"/>
    </g>
    <g data-part="crater">
    <circle class="ko" cx="12" cy="40" r="2.4"/>
    <circle class="ko" cx="32" cy="37" r="2"/>
    <circle class="ko" cx="36.6" cy="42" r="1.8"/>
    </g>`,
  line: `
    <g data-part="ground">
    <path class="s" d="M3 45 C5 34 14 29.6 24 29.6 C34 29.6 43 34 45 45 Z"/>
    </g>
    <g data-part="flag">
    <path class="s ac" d="M23.8 32 A1.8 1.8 0 0 1 20.2 32 L20.2 6 A1.8 1.8 0 0 1 23.8 6 Z"/>
    <path class="s ac" d="M22.6 5 H38 A2 2 0 0 1 39.6 8.2 L36.6 12 L39.6 15.8 A2 2 0 0 1 38 19 H22.6 Z"/>
    </g>
    <g data-part="crater">
    <circle class="dot" cx="12" cy="40" r="2.04"/>
    <circle class="dot" cx="32" cy="37" r="1.7"/>
    <circle class="dot" cx="36.6" cy="42" r="1.53"/>
    </g>`,
  pen: { 0: [40.4, 7], 1: "M22 32.3 L22 5.7" },
  parts: { ground: null, flag: null, crater: null },
  motion: [
    { verb: "slide", part: "flag", by: [0, -3], hold: 50, sfx: "chop" },
    { verb: "press", part: "ground", depth: 1.4, sfx: "none", delay: 140 },
  ],
};
