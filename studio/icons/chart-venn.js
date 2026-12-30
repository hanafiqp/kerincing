// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-venn", label: "Chart venn", group: "Charts", story: "Circles meet in the middle", color: "#4A90FF", accent: "#FF5C93",
  body: "ui", size: 0.5,
  glass: { front: ["b"], back: ["a"], top: ["both"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M3.6 24 A13 13 0 1 0 29.6 24 A13 13 0 1 0 3.6 24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A13 13 0 1 0 29.6 24 A13 13 0 1 0 3.6 24 Z" fill="#FF5C93"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M18.4 24 A13 13 0 1 0 44.4 24 A13 13 0 1 0 18.4 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.4 24 A13 13 0 1 0 44.4 24 A13 13 0 1 0 18.4 24 Z" fill="#4A90FF"/>
    </g>
    <g data-part="both">
    <path class="sh" d="M24 13.4 A13 13 0 0 1 24 34.6 A13 13 0 0 1 24 13.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 13.4 A13 13 0 0 1 24 34.6 A13 13 0 0 1 24 13.4 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M3.6 24 A13 13 0 1 0 29.6 24 A13 13 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A13 13 0 1 0 29.6 24 A13 13 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M18.4 24 A13 13 0 1 0 44.4 24 A13 13 0 1 0 18.4 24 Z"/>
    <path d="M18.4 24 A13 13 0 1 0 44.4 24 A13 13 0 1 0 18.4 24 Z"/>
    </g>
    <g data-part="both">
    <path class="gap" d="M24 13.4 A13 13 0 0 1 24 34.6 A13 13 0 0 1 24 13.4 Z"/>
    <path d="M24 13.4 A13 13 0 0 1 24 34.6 A13 13 0 0 1 24 13.4 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M3.6 24 A13 13 0 1 0 29.6 24 A13 13 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M18.4 24 A13 13 0 1 0 44.4 24 A13 13 0 1 0 18.4 24 Z"/>
    </g>
    <g data-part="both">
    <path class="s ac" d="M24 13.4 A13 13 0 0 1 24 34.6 A13 13 0 0 1 24 13.4 Z"/>
    </g>`,
  pen: { 0: [62, 6.1], 1: [45.2, 6.1], 2: "M21.43 15.78 L23.3 20.63 Q23.7 21.68 23.85 22.8 Q24 23.91 23.87 25.03 Q23.74 26.15 23.35 27.2 L21.46 32.26" },
  parts: { a: null, b: null, both: null },
  motion: [
    { verb: "slide", part: "a", by: [-2.4, 0], hold: 50, sfx: "bubble" },
    { verb: "slide", part: "b", by: [2.4, 0], hold: 50, sfx: "none" },
  ],
};
