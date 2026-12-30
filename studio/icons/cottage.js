// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cottage", label: "Cottage", group: "Buildings", story: "Smoke curls from the chimney", color: "#FF8A3D", accent: "#FF5263",
  body: "stone", size: 3,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10.6 21 H37.4 A2.6 2.6 0 0 1 40 23.6 V41.4 A2.6 2.6 0 0 1 37.4 44 H10.6 A2.6 2.6 0 0 1 8 41.4 V23.6 A2.6 2.6 0 0 1 10.6 21 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10.6 21 H37.4 A2.6 2.6 0 0 1 40 23.6 V41.4 A2.6 2.6 0 0 1 37.4 44 H10.6 A2.6 2.6 0 0 1 8 41.4 V23.6 A2.6 2.6 0 0 1 10.6 21 Z" fill="#FF8A3D"/>
    <path d="M19.4 44 V33.6 A4.6 4.6 0 0 1 28.6 33.6 V44 Z" fill="#ffe5d4"/>
    <circle cx="13.6" cy="31" r="2.4" fill="#26315C"/>
    <circle cx="34.4" cy="31" r="2.4" fill="#26315C"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M32.4 5 H35.6 A1.4 1.4 0 0 1 37 6.4 V15.6 A1.4 1.4 0 0 1 35.6 17 H32.4 A1.4 1.4 0 0 1 31 15.6 V6.4 A1.4 1.4 0 0 1 32.4 5 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.4 5 H35.6 A1.4 1.4 0 0 1 37 6.4 V15.6 A1.4 1.4 0 0 1 35.6 17 H32.4 A1.4 1.4 0 0 1 31 15.6 V6.4 A1.4 1.4 0 0 1 32.4 5 Z" fill="#FF5263"/>
    <path class="sh" d="M22.06 5.73 Q24 4 25.94 5.73 L44.05 21.8 Q45.4 23 43.6 23 L4.4 23 Q2.6 23 3.95 21.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.06 5.73 Q24 4 25.94 5.73 L44.05 21.8 Q45.4 23 43.6 23 L4.4 23 Q2.6 23 3.95 21.8 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10.6 21 H37.4 A2.6 2.6 0 0 1 40 23.6 V41.4 A2.6 2.6 0 0 1 37.4 44 H10.6 A2.6 2.6 0 0 1 8 41.4 V23.6 A2.6 2.6 0 0 1 10.6 21 Z"/>
    <path d="M10.6 21 H37.4 A2.6 2.6 0 0 1 40 23.6 V41.4 A2.6 2.6 0 0 1 37.4 44 H10.6 A2.6 2.6 0 0 1 8 41.4 V23.6 A2.6 2.6 0 0 1 10.6 21 Z"/>
    <path class="ko" d="M19.4 44 V33.6 A4.6 4.6 0 0 1 28.6 33.6 V44 Z"/>
    <circle class="ko" cx="13.6" cy="31" r="2.4"/>
    <circle class="ko" cx="34.4" cy="31" r="2.4"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M32.4 5 H35.6 A1.4 1.4 0 0 1 37 6.4 V15.6 A1.4 1.4 0 0 1 35.6 17 H32.4 A1.4 1.4 0 0 1 31 15.6 V6.4 A1.4 1.4 0 0 1 32.4 5 Z"/>
    <path d="M32.4 5 H35.6 A1.4 1.4 0 0 1 37 6.4 V15.6 A1.4 1.4 0 0 1 35.6 17 H32.4 A1.4 1.4 0 0 1 31 15.6 V6.4 A1.4 1.4 0 0 1 32.4 5 Z"/>
    <path class="gap" d="M22.06 5.73 Q24 4 25.94 5.73 L44.05 21.8 Q45.4 23 43.6 23 L4.4 23 Q2.6 23 3.95 21.8 Z"/>
    <path d="M22.06 5.73 Q24 4 25.94 5.73 L44.05 21.8 Q45.4 23 43.6 23 L4.4 23 Q2.6 23 3.95 21.8 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10.6 21 H37.4 A2.6 2.6 0 0 1 40 23.6 V41.4 A2.6 2.6 0 0 1 37.4 44 H10.6 A2.6 2.6 0 0 1 8 41.4 V23.6 A2.6 2.6 0 0 1 10.6 21 Z"/>
    <path class="s lt" d="M19.4 44 V33.6 A4.6 4.6 0 0 1 28.6 33.6 V44 Z"/>
    <circle class="dot" cx="13.6" cy="31" r="2.04"/>
    <circle class="dot" cx="34.4" cy="31" r="2.04"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M32.4 5 H35.6 A1.4 1.4 0 0 1 37 6.4 V15.6 A1.4 1.4 0 0 1 35.6 17 H32.4 A1.4 1.4 0 0 1 31 15.6 V6.4 A1.4 1.4 0 0 1 32.4 5 Z"/>
    <path class="s ac" d="M22.06 5.73 Q24 4 25.94 5.73 L44.05 21.8 Q45.4 23 43.6 23 L4.4 23 Q2.6 23 3.95 21.8 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.3], 5: [88.4, 6.8] },
  parts: { body: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -2.6], hold: 50, sfx: "steam" },
  ],
};
