// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sandcastle", label: "Sandcastle", group: "Beach & sea", story: "A wave comes close", color: "#FFBE2E", accent: "#FF5263",
  body: "stone", size: 0.8,
  glass: { front: ["castle"], back: ["flag"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flag">
    <path class="sh" d="M23 2.6 H34 L31 6.4 L34 10 H26.6 V15 H23 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M23 2.6 H34 L31 6.4 L34 10 H26.6 V15 H23 Z" fill="#FF5263"/>
    </g>
    <g data-part="castle">
    <path class="sh" d="M16 14 H20 V17 H22.6 V14 H27.4 V17 H30 V14 H33 V24 H36 V21 H40 V24 H44 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V24 H8 V21 H12 V24 H16 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16 14 H20 V17 H22.6 V14 H27.4 V17 H30 V14 H33 V24 H36 V21 H40 V24 H44 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V24 H8 V21 H12 V24 H16 Z" fill="#FFBE2E"/>
    <path d="M19.4 44 V34.6 A4.6 4.6 0 0 1 28.6 34.6 V44 Z" fill="#c1922f"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flag">
    <path class="gap" d="M23 2.6 H34 L31 6.4 L34 10 H26.6 V15 H23 Z"/>
    <path d="M23 2.6 H34 L31 6.4 L34 10 H26.6 V15 H23 Z"/>
    </g>
    <g data-part="castle">
    <path class="gap" d="M16 14 H20 V17 H22.6 V14 H27.4 V17 H30 V14 H33 V24 H36 V21 H40 V24 H44 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V24 H8 V21 H12 V24 H16 Z"/>
    <path d="M16 14 H20 V17 H22.6 V14 H27.4 V17 H30 V14 H33 V24 H36 V21 H40 V24 H44 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V24 H8 V21 H12 V24 H16 Z"/>
    <path class="ko" d="M19.4 44 V34.6 A4.6 4.6 0 0 1 28.6 34.6 V44 Z"/>
    </g>`,
  line: `
    <g data-part="flag">
    <path class="s ac" d="M23 2.6 H34 L31 6.4 L34 10 H26.6 V15 H23 Z"/>
    </g>
    <g data-part="castle">
    <path class="s" d="M16 14 H20 V17 H22.6 V14 H27.4 V17 H30 V14 H33 V24 H36 V21 H40 V24 H44 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V24 H8 V21 H12 V24 H16 Z"/>
    <path class="s lt" d="M19.4 44 V34.6 A4.6 4.6 0 0 1 28.6 34.6 V44 Z"/>
    </g>`,
  pen: { 1: [57.8, 7.4] },
  parts: { flag: null, castle: null },
  motion: [
    { verb: "press", part: "castle", depth: 2, sfx: "crunch" },
    { verb: "ring", part: "flag", pivot: [24.6, 15], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
