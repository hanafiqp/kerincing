// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cheese-wheel", label: "Cheese wheel", group: "Food", story: "A wedge comes out", color: "#FFBE2E", accent: "#FF8A3D",
  body: "food", size: 0.8,
  glass: { front: ["wheel"], back: ["wedge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wheel">
    <path class="sh" d="M24 24 L40 11.4 A20.4 20.4 0 1 0 44 27.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 24 L40 11.4 A20.4 20.4 0 1 0 44 27.6 Z" fill="#FFBE2E"/>
    <circle cx="15" cy="15.4" r="3" fill="#c1922f"/>
    <circle cx="12.6" cy="29" r="2.4" fill="#c1922f"/>
    <circle cx="24" cy="36" r="3" fill="#c1922f"/>
    <circle cx="34" cy="32.6" r="2.2" fill="#c1922f"/>
    </g>
    <g data-part="wedge">
    <path class="sh" d="M29.4 20.4 L42.4 10 A20 20 0 0 1 45.4 22.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.4 20.4 L42.4 10 A20 20 0 0 1 45.4 22.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wheel">
    <path class="gap" d="M24 24 L40 11.4 A20.4 20.4 0 1 0 44 27.6 Z"/>
    <path d="M24 24 L40 11.4 A20.4 20.4 0 1 0 44 27.6 Z"/>
    <circle class="ko" cx="15" cy="15.4" r="3"/>
    <circle class="ko" cx="12.6" cy="29" r="2.4"/>
    <circle class="ko" cx="24" cy="36" r="3"/>
    <circle class="ko" cx="34" cy="32.6" r="2.2"/>
    </g>
    <g data-part="wedge">
    <path class="gap" d="M29.4 20.4 L42.4 10 A20 20 0 0 1 45.4 22.4 Z"/>
    <path d="M29.4 20.4 L42.4 10 A20 20 0 0 1 45.4 22.4 Z"/>
    </g>`,
  line: `
    <g data-part="wheel">
    <path class="s" d="M24 24 L40 11.4 A20.4 20.4 0 1 0 44 27.6 Z"/>
    <circle class="dot" cx="15" cy="15.4" r="2.55"/>
    <circle class="dot" cx="12.6" cy="29" r="2.04"/>
    <circle class="dot" cx="24" cy="36" r="2.55"/>
    <circle class="dot" cx="34" cy="32.6" r="1.87"/>
    </g>
    <g data-part="wedge">
    <path class="s ac" d="M29.4 20.4 L42.4 10 A20 20 0 0 1 45.4 22.4 Z"/>
    </g>`,
  pen: { 0: [27.8, 7.4] },
  parts: { wheel: null, wedge: null },
  motion: [
    { verb: "slide", part: "wedge", by: [3, -1], hold: 120, sfx: "squish" },
  ],
};
