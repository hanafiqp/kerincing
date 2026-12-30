// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-engine", label: "Car engine", group: "Car parts", story: "Turns over and starts", color: "#FF8A3D", accent: "#7C8DB5",
  body: "metal", size: 4,
  glass: { front: ["block"], back: ["fan"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="fan">
    <path class="sh" d="M38.4 17 H42.2 A2.4 2.4 0 0 1 44.6 19.4 V34.6 A2.4 2.4 0 0 1 42.2 37 H38.4 A2.4 2.4 0 0 1 36 34.6 V19.4 A2.4 2.4 0 0 1 38.4 17 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M38.4 17 H42.2 A2.4 2.4 0 0 1 44.6 19.4 V34.6 A2.4 2.4 0 0 1 42.2 37 H38.4 A2.4 2.4 0 0 1 36 34.6 V19.4 A2.4 2.4 0 0 1 38.4 17 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5.4 20 H7.4 A2 2 0 0 1 9.4 22 V32 A2 2 0 0 1 7.4 34 H5.4 A2 2 0 0 1 3.4 32 V22 A2 2 0 0 1 5.4 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5.4 20 H7.4 A2 2 0 0 1 9.4 22 V32 A2 2 0 0 1 7.4 34 H5.4 A2 2 0 0 1 3.4 32 V22 A2 2 0 0 1 5.4 20 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="block">
    <path class="sh" d="M13 14 H28 V8 H17 V4.4 H32 V14 L37 18 V37 A3 3 0 0 1 34 40 H18 L13 36 H10 V17 A3 3 0 0 1 13 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 14 H28 V8 H17 V4.4 H32 V14 L37 18 V37 A3 3 0 0 1 34 40 H18 L13 36 H10 V17 A3 3 0 0 1 13 14 Z" fill="#FF8A3D"/>
    <path d="M25.4 18.6 L17 28.6 H22.4 L20.6 36 L29.4 25.6 H24 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="fan">
    <path class="gap" d="M38.4 17 H42.2 A2.4 2.4 0 0 1 44.6 19.4 V34.6 A2.4 2.4 0 0 1 42.2 37 H38.4 A2.4 2.4 0 0 1 36 34.6 V19.4 A2.4 2.4 0 0 1 38.4 17 Z"/>
    <path d="M38.4 17 H42.2 A2.4 2.4 0 0 1 44.6 19.4 V34.6 A2.4 2.4 0 0 1 42.2 37 H38.4 A2.4 2.4 0 0 1 36 34.6 V19.4 A2.4 2.4 0 0 1 38.4 17 Z"/>
    <path class="gap" d="M5.4 20 H7.4 A2 2 0 0 1 9.4 22 V32 A2 2 0 0 1 7.4 34 H5.4 A2 2 0 0 1 3.4 32 V22 A2 2 0 0 1 5.4 20 Z"/>
    <path d="M5.4 20 H7.4 A2 2 0 0 1 9.4 22 V32 A2 2 0 0 1 7.4 34 H5.4 A2 2 0 0 1 3.4 32 V22 A2 2 0 0 1 5.4 20 Z"/>
    </g>
    <g data-part="block">
    <path class="gap" d="M13 14 H28 V8 H17 V4.4 H32 V14 L37 18 V37 A3 3 0 0 1 34 40 H18 L13 36 H10 V17 A3 3 0 0 1 13 14 Z"/>
    <path d="M13 14 H28 V8 H17 V4.4 H32 V14 L37 18 V37 A3 3 0 0 1 34 40 H18 L13 36 H10 V17 A3 3 0 0 1 13 14 Z"/>
    <path class="ko" d="M25.4 18.6 L17 28.6 H22.4 L20.6 36 L29.4 25.6 H24 Z"/>
    </g>`,
  line: `
    <g data-part="fan">
    <path class="s ac" d="M38.4 17 H42.2 A2.4 2.4 0 0 1 44.6 19.4 V34.6 A2.4 2.4 0 0 1 42.2 37 H38.4 A2.4 2.4 0 0 1 36 34.6 V19.4 A2.4 2.4 0 0 1 38.4 17 Z"/>
    <path class="s ac" d="M5.4 20 H7.4 A2 2 0 0 1 9.4 22 V32 A2 2 0 0 1 7.4 34 H5.4 A2 2 0 0 1 3.4 32 V22 A2 2 0 0 1 5.4 20 Z"/>
    </g>
    <g data-part="block">
    <path class="s" d="M13 14 H28 V8 H17 V4.4 H32 V14 L37 18 V37 A3 3 0 0 1 34 40 H18 L13 36 H10 V17 A3 3 0 0 1 13 14 Z"/>
    <path class="s lt" d="M25.4 18.6 L17 28.6 H22.4 L20.6 36 L29.4 25.6 H24 Z"/>
    </g>`,
  pen: { 1: "M6.4 21.3 L6.4 32.7", 2: [5.6, 7.4] },
  parts: { fan: null, block: null },
  motion: [
    { verb: "ring", part: "block", pivot: [24, 40], style: "rattle", amp: 3, cycles: 5, tone: "none", sfx: "engine" },
    { verb: "slide", part: "fan", by: [1, 0], hold: 50, sfx: "none" },
  ],
};
