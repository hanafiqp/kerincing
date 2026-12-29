// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blend-mode", label: "Blend mode", group: "Drawing tools", story: "Two colors mix", color: "#FF6FA5", accent: "#3F9BFF",
  body: "ui", size: 0.6,
  glass: { front: ["b"], back: ["a"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M3.4 24 A13.6 13.6 0 1 0 30.6 24 A13.6 13.6 0 1 0 3.4 24 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A13.6 13.6 0 1 0 30.6 24 A13.6 13.6 0 1 0 3.4 24 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M17.4 24 A13.6 13.6 0 1 0 44.6 24 A13.6 13.6 0 1 0 17.4 24 Z M31 15.6 A8.4 8.4 0 1 1 31 32.4 A8.4 8.4 0 1 1 31 15.6 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M17.4 24 A13.6 13.6 0 1 0 44.6 24 A13.6 13.6 0 1 0 17.4 24 Z M31 15.6 A8.4 8.4 0 1 1 31 32.4 A8.4 8.4 0 1 1 31 15.6 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M3.4 24 A13.6 13.6 0 1 0 30.6 24 A13.6 13.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A13.6 13.6 0 1 0 30.6 24 A13.6 13.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M17.4 24 A13.6 13.6 0 1 0 44.6 24 A13.6 13.6 0 1 0 17.4 24 Z M31 15.6 A8.4 8.4 0 1 1 31 32.4 A8.4 8.4 0 1 1 31 15.6 Z"/>
    <path d="M17.4 24 A13.6 13.6 0 1 0 44.6 24 A13.6 13.6 0 1 0 17.4 24 Z M31 15.6 A8.4 8.4 0 1 1 31 32.4 A8.4 8.4 0 1 1 31 15.6 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M3.4 24 A13.6 13.6 0 1 0 30.6 24 A13.6 13.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M17.4 24 A13.6 13.6 0 1 0 44.6 24 A13.6 13.6 0 1 0 17.4 24 Z M31 15.6 A8.4 8.4 0 1 1 31 32.4 A8.4 8.4 0 1 1 31 15.6 Z"/>
    </g>`,
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [3, 0], hold: 160, sfx: "bubble" },
    { verb: "slide", part: "b", by: [-3, 0], hold: 160, sfx: "none" },
  ],
};
