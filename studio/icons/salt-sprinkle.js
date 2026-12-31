// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "salt-sprinkle", label: "Salt sprinkle", group: "More food", story: "A pinch from high up", color: "#7C8DB5", accent: "#16B8C4",
  body: "plastic", size: 0.1,
  glass: { front: ["shaker"], back: ["grains"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="grains">
    <path class="sh" d="M11.6 34 A2.4 2.4 0 1 0 16.4 34 A2.4 2.4 0 1 0 11.6 34 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.6 34 A2.4 2.4 0 1 0 16.4 34 A2.4 2.4 0 1 0 11.6 34 Z" fill="#16B8C4"/>
    <path class="sh" d="M21.6 38 A2.4 2.4 0 1 0 26.4 38 A2.4 2.4 0 1 0 21.6 38 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21.6 38 A2.4 2.4 0 1 0 26.4 38 A2.4 2.4 0 1 0 21.6 38 Z" fill="#16B8C4"/>
    <path class="sh" d="M31.6 34 A2.4 2.4 0 1 0 36.4 34 A2.4 2.4 0 1 0 31.6 34 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M31.6 34 A2.4 2.4 0 1 0 36.4 34 A2.4 2.4 0 1 0 31.6 34 Z" fill="#16B8C4"/>
    <path class="sh" d="M17 43 A2 2 0 1 0 21 43 A2 2 0 1 0 17 43 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M17 43 A2 2 0 1 0 21 43 A2 2 0 1 0 17 43 Z" fill="#16B8C4"/>
    <path class="sh" d="M27 43 A2 2 0 1 0 31 43 A2 2 0 1 0 27 43 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27 43 A2 2 0 1 0 31 43 A2 2 0 1 0 27 43 Z" fill="#16B8C4"/>
    </g>
    <g data-part="shaker">
    <path class="sh" d="M15 4 H33 L36 25 A3 3 0 0 1 33 28.4 H15 A3 3 0 0 1 12 25 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 4 H33 L36 25 A3 3 0 0 1 33 28.4 H15 A3 3 0 0 1 12 25 Z" fill="#7C8DB5"/>
    <path d="M14.6 16.6 L33.4 16.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19" cy="23" r="1.7" fill="#fff"/>
    <circle cx="24" cy="23" r="1.7" fill="#fff"/>
    <circle cx="29" cy="23" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="grains">
    <path class="gap" d="M11.6 34 A2.4 2.4 0 1 0 16.4 34 A2.4 2.4 0 1 0 11.6 34 Z"/>
    <path d="M11.6 34 A2.4 2.4 0 1 0 16.4 34 A2.4 2.4 0 1 0 11.6 34 Z"/>
    <path class="gap" d="M21.6 38 A2.4 2.4 0 1 0 26.4 38 A2.4 2.4 0 1 0 21.6 38 Z"/>
    <path d="M21.6 38 A2.4 2.4 0 1 0 26.4 38 A2.4 2.4 0 1 0 21.6 38 Z"/>
    <path class="gap" d="M31.6 34 A2.4 2.4 0 1 0 36.4 34 A2.4 2.4 0 1 0 31.6 34 Z"/>
    <path d="M31.6 34 A2.4 2.4 0 1 0 36.4 34 A2.4 2.4 0 1 0 31.6 34 Z"/>
    <path class="gap" d="M17 43 A2 2 0 1 0 21 43 A2 2 0 1 0 17 43 Z"/>
    <path d="M17 43 A2 2 0 1 0 21 43 A2 2 0 1 0 17 43 Z"/>
    <path class="gap" d="M27 43 A2 2 0 1 0 31 43 A2 2 0 1 0 27 43 Z"/>
    <path d="M27 43 A2 2 0 1 0 31 43 A2 2 0 1 0 27 43 Z"/>
    </g>
    <g data-part="shaker">
    <path class="gap" d="M15 4 H33 L36 25 A3 3 0 0 1 33 28.4 H15 A3 3 0 0 1 12 25 Z"/>
    <path d="M15 4 H33 L36 25 A3 3 0 0 1 33 28.4 H15 A3 3 0 0 1 12 25 Z"/>
    <path class="ko" d="M14.6 16.7 Q14.6 18 15.9 18 L32.1 18 Q33.4 18 33.4 16.7 L33.4 16.5 Q33.4 15.2 32.1 15.2 L15.9 15.2 Q14.6 15.2 14.6 16.5 Z"/>
    <circle class="ko" cx="19" cy="23" r="1.7"/>
    <circle class="ko" cx="24" cy="23" r="1.7"/>
    <circle class="ko" cx="29" cy="23" r="1.7"/>
    </g>`,
  line: `
    <g data-part="grains">
    <path class="s ac" d="M11.6 34 A2.4 2.4 0 1 0 16.4 34 A2.4 2.4 0 1 0 11.6 34 Z"/>
    <path class="s ac" d="M21.6 38 A2.4 2.4 0 1 0 26.4 38 A2.4 2.4 0 1 0 21.6 38 Z"/>
    <path class="s ac" d="M31.6 34 A2.4 2.4 0 1 0 36.4 34 A2.4 2.4 0 1 0 31.6 34 Z"/>
    <path class="s ac" d="M17 43 A2 2 0 1 0 21 43 A2 2 0 1 0 17 43 Z"/>
    <path class="s ac" d="M27 43 A2 2 0 1 0 31 43 A2 2 0 1 0 27 43 Z"/>
    </g>
    <g data-part="shaker">
    <path class="s" d="M15 4 H33 L36 25 A3 3 0 0 1 33 28.4 H15 A3 3 0 0 1 12 25 Z"/>
    <path d="M14.6 16.6 L33.4 16.6"/>
    <circle class="dot" cx="19" cy="23" r="1.44"/>
    <circle class="dot" cx="24" cy="23" r="1.44"/>
    <circle class="dot" cx="29" cy="23" r="1.44"/>
    </g>`,
  pen: { 5: [9.2, 6.4] },
  parts: { grains: null, shaker: null },
  motion: [
    { verb: "ring", part: "shaker", pivot: [24, 6], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "shaker" },
    { verb: "slide", part: "grains", by: [0, 3], hold: 50, sfx: "none" },
  ],
};
