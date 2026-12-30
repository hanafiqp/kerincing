// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dinosaur", label: "Dinosaur", group: "Wild animals", story: "Stomps by", color: "#5DB84A", accent: "#FF8A3D",
  body: "creature", size: 6,
  glass: { front: ["body"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="back">
    <path class="sh" d="M8 26 L10 19.4 L15 22 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 26 L10 19.4 L15 22 Z" fill="#FF8A3D"/>
    <path class="sh" d="M16 20 L19.6 13.4 L24 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16 20 L19.6 13.4 L24 18 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M31 4 H39 A5.6 5.6 0 0 1 44.6 9.6 V13 A3 3 0 0 1 41.6 16 H35 C35 24 36 28 34 33 V42 A2.4 2.4 0 0 1 31.6 44.4 H27 V37 H20 V42 A2.4 2.4 0 0 1 17.6 44.4 H13 V36 C8 35 4 31 3.4 24 C7 28 12 28 16 24.4 C20 21 24.4 19 25 12 A8 8 0 0 1 31 4 Z" fill="#498d43" transform="translate(0 1.6)"/>
    <path d="M31 4 H39 A5.6 5.6 0 0 1 44.6 9.6 V13 A3 3 0 0 1 41.6 16 H35 C35 24 36 28 34 33 V42 A2.4 2.4 0 0 1 31.6 44.4 H27 V37 H20 V42 A2.4 2.4 0 0 1 17.6 44.4 H13 V36 C8 35 4 31 3.4 24 C7 28 12 28 16 24.4 C20 21 24.4 19 25 12 A8 8 0 0 1 31 4 Z" fill="#5DB84A"/>
    <circle cx="34.6" cy="9.6" r="1.9" fill="#498d43"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="back">
    <path class="gap" d="M8 26 L10 19.4 L15 22 Z"/>
    <path d="M8 26 L10 19.4 L15 22 Z"/>
    <path class="gap" d="M16 20 L19.6 13.4 L24 18 Z"/>
    <path d="M16 20 L19.6 13.4 L24 18 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M31 4 H39 A5.6 5.6 0 0 1 44.6 9.6 V13 A3 3 0 0 1 41.6 16 H35 C35 24 36 28 34 33 V42 A2.4 2.4 0 0 1 31.6 44.4 H27 V37 H20 V42 A2.4 2.4 0 0 1 17.6 44.4 H13 V36 C8 35 4 31 3.4 24 C7 28 12 28 16 24.4 C20 21 24.4 19 25 12 A8 8 0 0 1 31 4 Z"/>
    <path d="M31 4 H39 A5.6 5.6 0 0 1 44.6 9.6 V13 A3 3 0 0 1 41.6 16 H35 C35 24 36 28 34 33 V42 A2.4 2.4 0 0 1 31.6 44.4 H27 V37 H20 V42 A2.4 2.4 0 0 1 17.6 44.4 H13 V36 C8 35 4 31 3.4 24 C7 28 12 28 16 24.4 C20 21 24.4 19 25 12 A8 8 0 0 1 31 4 Z"/>
    <circle class="ko" cx="34.6" cy="9.6" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="back">
    <path class="s ac" d="M8 26 L10 19.4 L15 22 Z"/>
    <path class="s ac" d="M16 20 L19.6 13.4 L24 18 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M31 4 H39 A5.6 5.6 0 0 1 44.6 9.6 V13 A3 3 0 0 1 41.6 16 H35 C35 24 36 28 34 33 V42 A2.4 2.4 0 0 1 31.6 44.4 H27 V37 H20 V42 A2.4 2.4 0 0 1 17.6 44.4 H13 V36 C8 35 4 31 3.4 24 C7 28 12 28 16 24.4 C20 21 24.4 19 25 12 A8 8 0 0 1 31 4 Z"/>
    <circle class="dot" cx="34.6" cy="9.6" r="1.61"/>
    </g>
    </g>`,
  pen: { 2: [33.8, 7.4] },
  parts: { all: null, back: "all", body: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "boot" },
  ],
};
