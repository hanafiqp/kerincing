// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crown", label: "Crown", group: "Tales & fantasy", story: "Set on the head", color: "#FFBE2E", accent: "#FF5263",
  body: "metal", size: 0.8,
  glass: { front: ["crown"], back: ["gems"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="gems">
    <path class="sh" d="M2.2 12 A3.4 3.4 0 1 0 9 12 A3.4 3.4 0 1 0 2.2 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M2.2 12 A3.4 3.4 0 1 0 9 12 A3.4 3.4 0 1 0 2.2 12 Z" fill="#FF5263"/>
    <path class="sh" d="M20.2 7.4 A3.8 3.8 0 1 0 27.8 7.4 A3.8 3.8 0 1 0 20.2 7.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.2 7.4 A3.8 3.8 0 1 0 27.8 7.4 A3.8 3.8 0 1 0 20.2 7.4 Z" fill="#FF5263"/>
    <path class="sh" d="M39 12 A3.4 3.4 0 1 0 45.8 12 A3.4 3.4 0 1 0 39 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M39 12 A3.4 3.4 0 1 0 45.8 12 A3.4 3.4 0 1 0 39 12 Z" fill="#FF5263"/>
    </g>
    <g data-part="crown">
    <path class="sh" d="M6 14 L15 23 L22.6 9.6 A1.7 1.7 0 0 1 25.4 9.6 L33 23 L42 14 L39 40 A2.4 2.4 0 0 1 36.6 42 H11.4 A2.4 2.4 0 0 1 9 40 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 14 L15 23 L22.6 9.6 A1.7 1.7 0 0 1 25.4 9.6 L33 23 L42 14 L39 40 A2.4 2.4 0 0 1 36.6 42 H11.4 A2.4 2.4 0 0 1 9 40 Z" fill="#FFBE2E"/>
    <path d="M13 34.4 L35 34.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="gems">
    <path class="gap" d="M2.2 12 A3.4 3.4 0 1 0 9 12 A3.4 3.4 0 1 0 2.2 12 Z"/>
    <path d="M2.2 12 A3.4 3.4 0 1 0 9 12 A3.4 3.4 0 1 0 2.2 12 Z"/>
    <path class="gap" d="M20.2 7.4 A3.8 3.8 0 1 0 27.8 7.4 A3.8 3.8 0 1 0 20.2 7.4 Z"/>
    <path d="M20.2 7.4 A3.8 3.8 0 1 0 27.8 7.4 A3.8 3.8 0 1 0 20.2 7.4 Z"/>
    <path class="gap" d="M39 12 A3.4 3.4 0 1 0 45.8 12 A3.4 3.4 0 1 0 39 12 Z"/>
    <path d="M39 12 A3.4 3.4 0 1 0 45.8 12 A3.4 3.4 0 1 0 39 12 Z"/>
    </g>
    <g data-part="crown">
    <path class="gap" d="M6 14 L15 23 L22.6 9.6 A1.7 1.7 0 0 1 25.4 9.6 L33 23 L42 14 L39 40 A2.4 2.4 0 0 1 36.6 42 H11.4 A2.4 2.4 0 0 1 9 40 Z"/>
    <path d="M6 14 L15 23 L22.6 9.6 A1.7 1.7 0 0 1 25.4 9.6 L33 23 L42 14 L39 40 A2.4 2.4 0 0 1 36.6 42 H11.4 A2.4 2.4 0 0 1 9 40 Z"/>
    <path class="ko" d="M13 34.54 Q13 36.24 14.7 36.24 L33.3 36.24 Q35 36.24 35 34.54 L35 34.26 Q35 32.56 33.3 32.56 L14.7 32.56 Q13 32.56 13 34.26 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="gems">
    <path class="s ac" d="M2.2 12 A3.4 3.4 0 1 0 9 12 A3.4 3.4 0 1 0 2.2 12 Z"/>
    <path class="s ac" d="M20.2 7.4 A3.8 3.8 0 1 0 27.8 7.4 A3.8 3.8 0 1 0 20.2 7.4 Z"/>
    <path class="s ac" d="M39 12 A3.4 3.4 0 1 0 45.8 12 A3.4 3.4 0 1 0 39 12 Z"/>
    </g>
    <g data-part="crown">
    <path class="s" d="M6 14 L15 23 L22.6 9.6 A1.7 1.7 0 0 1 25.4 9.6 L33 23 L42 14 L39 40 A2.4 2.4 0 0 1 36.6 42 H11.4 A2.4 2.4 0 0 1 9 40 Z"/>
    <path d="M13 34.4 L35 34.4"/>
    </g>
    </g>`,
  pen: { 3: [68, 7.4] },
  parts: { all: null, gems: "all", crown: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "brass" },
  ],
};
