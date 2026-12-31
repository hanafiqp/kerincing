// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-booth", label: "Ticket booth", group: "Street", story: "Two, please", color: "#8B5CF6", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["booth"], back: ["roof"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roof">
    <path class="sh" d="M24 3 L43 13 V18 H5 V13 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 3 L43 13 V18 H5 V13 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="booth">
    <path class="sh" d="M10.4 17 H37.6 A2.4 2.4 0 0 1 40 19.4 V42 A2.4 2.4 0 0 1 37.6 44.4 H10.4 A2.4 2.4 0 0 1 8 42 V19.4 A2.4 2.4 0 0 1 10.4 17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10.4 17 H37.6 A2.4 2.4 0 0 1 40 19.4 V42 A2.4 2.4 0 0 1 37.6 44.4 H10.4 A2.4 2.4 0 0 1 8 42 V19.4 A2.4 2.4 0 0 1 10.4 17 Z" fill="#8B5CF6"/>
    <path d="M16 33 V28 A8 8 0 0 1 32 28 V33 Z" fill="#e5dbfd"/>
    <path d="M13 38.4 L35 38.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roof">
    <path class="gap" d="M24 3 L43 13 V18 H5 V13 Z"/>
    <path d="M24 3 L43 13 V18 H5 V13 Z"/>
    </g>
    <g data-part="booth">
    <path class="gap" d="M10.4 17 H37.6 A2.4 2.4 0 0 1 40 19.4 V42 A2.4 2.4 0 0 1 37.6 44.4 H10.4 A2.4 2.4 0 0 1 8 42 V19.4 A2.4 2.4 0 0 1 10.4 17 Z"/>
    <path d="M10.4 17 H37.6 A2.4 2.4 0 0 1 40 19.4 V42 A2.4 2.4 0 0 1 37.6 44.4 H10.4 A2.4 2.4 0 0 1 8 42 V19.4 A2.4 2.4 0 0 1 10.4 17 Z"/>
    <path class="ko" d="M16 33 V28 A8 8 0 0 1 32 28 V33 Z"/>
    <path class="ko" d="M13 38.54 Q13 40.24 14.7 40.24 L33.3 40.24 Q35 40.24 35 38.54 L35 38.26 Q35 36.56 33.3 36.56 L14.7 36.56 Q13 36.56 13 38.26 Z"/>
    </g>`,
  line: `
    <g data-part="roof">
    <path class="s ac" d="M24 3 L43 13 V18 H5 V13 Z"/>
    </g>
    <g data-part="booth">
    <path class="s" d="M10.4 17 H37.6 A2.4 2.4 0 0 1 40 19.4 V42 A2.4 2.4 0 0 1 37.6 44.4 H10.4 A2.4 2.4 0 0 1 8 42 V19.4 A2.4 2.4 0 0 1 10.4 17 Z"/>
    <path class="s lt" d="M16 33 V28 A8 8 0 0 1 32 28 V33 Z"/>
    <path d="M13 38.4 L35 38.4"/>
    </g>`,
  pen: { 0: [7.4, 6.5], 1: [36.8, 7.4] },
  parts: { roof: null, booth: null },
  motion: [
    { verb: "press", part: "booth", depth: 2, sfx: "snip" },
    { verb: "slide", part: "roof", by: [0, -1.6], hold: 50, sfx: "none" },
  ],
};
