// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "underpants", label: "Underpants", group: "Clothing", story: "Fresh pair", color: "#4A90FF",
  body: "cloth", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pants">
    <path class="sh" d="M4 11 H44 V22 C36 23 31 29 30 38 H18 C17 29 12 23 4 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 11 H44 V22 C36 23 31 29 30 38 H18 C17 29 12 23 4 22 Z" fill="#4A90FF"/>
    <path d="M5 16.6 L43 16.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pants">
    <path class="gap" d="M4 11 H44 V22 C36 23 31 29 30 38 H18 C17 29 12 23 4 22 Z"/>
    <path d="M4 11 H44 V22 C36 23 31 29 30 38 H18 C17 29 12 23 4 22 Z"/>
    <path class="ko" d="M5 16.7 Q5 18 6.3 18 L41.7 18 Q43 18 43 16.7 L43 16.5 Q43 15.2 41.7 15.2 L6.3 15.2 Q5 15.2 5 16.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pants">
    <path class="s" d="M4 11 H44 V22 C36 23 31 29 30 38 H18 C17 29 12 23 4 22 Z"/>
    <path d="M5 16.6 L43 16.6"/>
    </g>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { all: null, pants: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -2.4], hold: 50, material: "soft" },
  ],
};
