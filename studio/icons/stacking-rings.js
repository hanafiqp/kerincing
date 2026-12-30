// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stacking-rings", label: "Stacking rings", group: "Baby", story: "Rings drop on", color: "#FF8A3D", accent: "#FF5263",
  body: "plastic", size: 0.3,
  glass: { front: ["b", "foot"], back: ["ball", "a", "c"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M19.4 7.4 A4.6 4.6 0 1 0 28.6 7.4 A4.6 4.6 0 1 0 19.4 7.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19.4 7.4 A4.6 4.6 0 1 0 28.6 7.4 A4.6 4.6 0 1 0 19.4 7.4 Z" fill="#FF5263"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M18.6 12.6 H29.4 A3.6 3.6 0 0 1 33 16.2 V16.6 A3.6 3.6 0 0 1 29.4 20.2 H18.6 A3.6 3.6 0 0 1 15 16.6 V16.2 A3.6 3.6 0 0 1 18.6 12.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.6 12.6 H29.4 A3.6 3.6 0 0 1 33 16.2 V16.6 A3.6 3.6 0 0 1 29.4 20.2 H18.6 A3.6 3.6 0 0 1 15 16.6 V16.2 A3.6 3.6 0 0 1 18.6 12.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M14.6 21 H33.4 A3.6 3.6 0 0 1 37 24.6 V25 A3.6 3.6 0 0 1 33.4 28.6 H14.6 A3.6 3.6 0 0 1 11 25 V24.6 A3.6 3.6 0 0 1 14.6 21 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.6 21 H33.4 A3.6 3.6 0 0 1 37 24.6 V25 A3.6 3.6 0 0 1 33.4 28.6 H14.6 A3.6 3.6 0 0 1 11 25 V24.6 A3.6 3.6 0 0 1 14.6 21 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M10.6 29.4 H37.4 A3.6 3.6 0 0 1 41 33 V33.4 A3.6 3.6 0 0 1 37.4 37 H10.6 A3.6 3.6 0 0 1 7 33.4 V33 A3.6 3.6 0 0 1 10.6 29.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10.6 29.4 H37.4 A3.6 3.6 0 0 1 41 33 V33.4 A3.6 3.6 0 0 1 37.4 37 H10.6 A3.6 3.6 0 0 1 7 33.4 V33 A3.6 3.6 0 0 1 10.6 29.4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M7 37.8 H41 A3 3 0 0 1 44 40.8 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V40.8 A3 3 0 0 1 7 37.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 37.8 H41 A3 3 0 0 1 44 40.8 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V40.8 A3 3 0 0 1 7 37.8 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M19.4 7.4 A4.6 4.6 0 1 0 28.6 7.4 A4.6 4.6 0 1 0 19.4 7.4 Z"/>
    <path d="M19.4 7.4 A4.6 4.6 0 1 0 28.6 7.4 A4.6 4.6 0 1 0 19.4 7.4 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M18.6 12.6 H29.4 A3.6 3.6 0 0 1 33 16.2 V16.6 A3.6 3.6 0 0 1 29.4 20.2 H18.6 A3.6 3.6 0 0 1 15 16.6 V16.2 A3.6 3.6 0 0 1 18.6 12.6 Z"/>
    <path d="M18.6 12.6 H29.4 A3.6 3.6 0 0 1 33 16.2 V16.6 A3.6 3.6 0 0 1 29.4 20.2 H18.6 A3.6 3.6 0 0 1 15 16.6 V16.2 A3.6 3.6 0 0 1 18.6 12.6 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M14.6 21 H33.4 A3.6 3.6 0 0 1 37 24.6 V25 A3.6 3.6 0 0 1 33.4 28.6 H14.6 A3.6 3.6 0 0 1 11 25 V24.6 A3.6 3.6 0 0 1 14.6 21 Z"/>
    <path d="M14.6 21 H33.4 A3.6 3.6 0 0 1 37 24.6 V25 A3.6 3.6 0 0 1 33.4 28.6 H14.6 A3.6 3.6 0 0 1 11 25 V24.6 A3.6 3.6 0 0 1 14.6 21 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M10.6 29.4 H37.4 A3.6 3.6 0 0 1 41 33 V33.4 A3.6 3.6 0 0 1 37.4 37 H10.6 A3.6 3.6 0 0 1 7 33.4 V33 A3.6 3.6 0 0 1 10.6 29.4 Z"/>
    <path d="M10.6 29.4 H37.4 A3.6 3.6 0 0 1 41 33 V33.4 A3.6 3.6 0 0 1 37.4 37 H10.6 A3.6 3.6 0 0 1 7 33.4 V33 A3.6 3.6 0 0 1 10.6 29.4 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M7 37.8 H41 A3 3 0 0 1 44 40.8 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V40.8 A3 3 0 0 1 7 37.8 Z"/>
    <path d="M7 37.8 H41 A3 3 0 0 1 44 40.8 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V40.8 A3 3 0 0 1 7 37.8 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s ac" d="M19.4 7.4 A4.6 4.6 0 1 0 28.6 7.4 A4.6 4.6 0 1 0 19.4 7.4 Z"/>
    </g>
    <g data-part="a">
    <path class="s ac" d="M18.6 12.6 H29.4 A3.6 3.6 0 0 1 33 16.2 V16.6 A3.6 3.6 0 0 1 29.4 20.2 H18.6 A3.6 3.6 0 0 1 15 16.6 V16.2 A3.6 3.6 0 0 1 18.6 12.6 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M14.6 21 H33.4 A3.6 3.6 0 0 1 37 24.6 V25 A3.6 3.6 0 0 1 33.4 28.6 H14.6 A3.6 3.6 0 0 1 11 25 V24.6 A3.6 3.6 0 0 1 14.6 21 Z"/>
    </g>
    <g data-part="c">
    <path class="s ac" d="M10.6 29.4 H37.4 A3.6 3.6 0 0 1 41 33 V33.4 A3.6 3.6 0 0 1 37.4 37 H10.6 A3.6 3.6 0 0 1 7 33.4 V33 A3.6 3.6 0 0 1 10.6 29.4 Z"/>
    </g>
    <g data-part="foot">
    <path class="s" d="M7 37.8 H41 A3 3 0 0 1 44 40.8 V41.4 A3 3 0 0 1 41 44.4 H7 A3 3 0 0 1 4 41.4 V40.8 A3 3 0 0 1 7 37.8 Z"/>
    </g>`,
  pen: { 4: [45.8, 6.4] },
  parts: { ball: null, a: null, b: null, c: null, foot: null },
  motion: [
    { verb: "slide", part: "a", by: [0, -4], hold: 50, sfx: "chop" },
    { verb: "slide", part: "ball", by: [0, -4], hold: 50, sfx: "none", delay: 60 },
  ],
};
