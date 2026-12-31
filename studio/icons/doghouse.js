// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "doghouse", label: "Doghouse", group: "Home things", story: "Someone's asleep inside", color: "#FF5263", accent: "#4A90FF",
  body: "wood", size: 2,
  glass: { front: ["house"], back: ["roof"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roof">
    <path class="sh" d="M22 4.6 A3 3 0 0 1 26 4.6 L44.4 20 A2.4 2.4 0 0 1 42.8 24.2 H5.2 A2.4 2.4 0 0 1 3.6 20 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M22 4.6 A3 3 0 0 1 26 4.6 L44.4 20 A2.4 2.4 0 0 1 42.8 24.2 H5.2 A2.4 2.4 0 0 1 3.6 20 Z" fill="#4A90FF"/>
    </g>
    <g data-part="house">
    <path class="sh" d="M8 24 H40 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 24 H40 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 Z" fill="#FF5263"/>
    <path d="M17 44 V35 A7 7 0 0 1 31 35 V44 Z" fill="#ffd9dd"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roof">
    <path class="gap" d="M22 4.6 A3 3 0 0 1 26 4.6 L44.4 20 A2.4 2.4 0 0 1 42.8 24.2 H5.2 A2.4 2.4 0 0 1 3.6 20 Z"/>
    <path d="M22 4.6 A3 3 0 0 1 26 4.6 L44.4 20 A2.4 2.4 0 0 1 42.8 24.2 H5.2 A2.4 2.4 0 0 1 3.6 20 Z"/>
    </g>
    <g data-part="house">
    <path class="gap" d="M8 24 H40 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 Z"/>
    <path d="M8 24 H40 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 Z"/>
    <path class="ko" d="M17 44 V35 A7 7 0 0 1 31 35 V44 Z"/>
    </g>`,
  line: `
    <g data-part="roof">
    <path class="s ac" d="M22 4.6 A3 3 0 0 1 26 4.6 L44.4 20 A2.4 2.4 0 0 1 42.8 24.2 H5.2 A2.4 2.4 0 0 1 3.6 20 Z"/>
    </g>
    <g data-part="house">
    <path class="s" d="M8 24 H40 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 Z"/>
    <path class="s lt" d="M17 44 V35 A7 7 0 0 1 31 35 V44 Z"/>
    </g>`,
  pen: { 0: [10.4, 7.1], 1: [39.8, 7.1] },
  parts: { roof: null, house: null },
  motion: [
    { verb: "press", part: "roof", depth: 2, sfx: "chop" },
  ],
};
