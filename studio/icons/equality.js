// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "equality", label: "Equality", group: "Gender & unity", story: "Two rings link", color: "#5B7CFF", accent: "#FF6FA5",
  body: "metal", size: 0.4,
  glass: { front: ["left"], back: ["right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M3 24 A13 13 0 1 0 29 24 A13 13 0 1 0 3 24 Z M16 16.6 A7.4 7.4 0 1 1 16 31.4 A7.4 7.4 0 1 1 16 16.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M3 24 A13 13 0 1 0 29 24 A13 13 0 1 0 3 24 Z M16 16.6 A7.4 7.4 0 1 1 16 31.4 A7.4 7.4 0 1 1 16 16.6 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M19 24 A13 13 0 1 0 45 24 A13 13 0 1 0 19 24 Z M32 16.6 A7.4 7.4 0 1 1 32 31.4 A7.4 7.4 0 1 1 32 16.6 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M19 24 A13 13 0 1 0 45 24 A13 13 0 1 0 19 24 Z M32 16.6 A7.4 7.4 0 1 1 32 31.4 A7.4 7.4 0 1 1 32 16.6 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M3 24 A13 13 0 1 0 29 24 A13 13 0 1 0 3 24 Z M16 16.6 A7.4 7.4 0 1 1 16 31.4 A7.4 7.4 0 1 1 16 16.6 Z"/>
    <path d="M3 24 A13 13 0 1 0 29 24 A13 13 0 1 0 3 24 Z M16 16.6 A7.4 7.4 0 1 1 16 31.4 A7.4 7.4 0 1 1 16 16.6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M19 24 A13 13 0 1 0 45 24 A13 13 0 1 0 19 24 Z M32 16.6 A7.4 7.4 0 1 1 32 31.4 A7.4 7.4 0 1 1 32 16.6 Z"/>
    <path d="M19 24 A13 13 0 1 0 45 24 A13 13 0 1 0 19 24 Z M32 16.6 A7.4 7.4 0 1 1 32 31.4 A7.4 7.4 0 1 1 32 16.6 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M3 24 A13 13 0 1 0 29 24 A13 13 0 1 0 3 24 Z M16 16.6 A7.4 7.4 0 1 1 16 31.4 A7.4 7.4 0 1 1 16 16.6 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M19 24 A13 13 0 1 0 45 24 A13 13 0 1 0 19 24 Z M32 16.6 A7.4 7.4 0 1 1 32 31.4 A7.4 7.4 0 1 1 32 16.6 Z"/>
    </g>`,
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [-3, 0], hold: 50, sfx: "clink" },
    { verb: "slide", part: "right", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
