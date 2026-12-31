// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "snow-globe", label: "Snow globe", group: "Play & wonders", story: "Shake for a snow day", color: "#4A90FF", accent: "#FF5263",
  body: "glass", size: 0.6,
  glass: { front: ["globe"], back: ["base"], top: ["tree"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="base">
    <path class="sh" d="M10 37 H38 L41 44.4 H7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10 37 H38 L41 44.4 H7 Z" fill="#FF5263"/>
    </g>
    <g data-part="globe">
    <path class="sh" d="M6 21 A18 18 0 1 0 42 21 A18 18 0 1 0 6 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 21 A18 18 0 1 0 42 21 A18 18 0 1 0 6 21 Z" fill="#4A90FF"/>
    <circle cx="15" cy="12" r="1.7" fill="#fff"/>
    <circle cx="31" cy="10" r="1.7" fill="#fff"/>
    <circle cx="35" cy="19" r="1.7" fill="#fff"/>
    <circle cx="12" cy="21" r="1.7" fill="#fff"/>
    </g>
    <g data-part="tree">
    <path class="sh" d="M24 9 L33 22 H29 L35 31 H13 L19 22 H15 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 9 L33 22 H29 L35 31 H13 L19 22 H15 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="base">
    <path class="gap" d="M10 37 H38 L41 44.4 H7 Z"/>
    <path d="M10 37 H38 L41 44.4 H7 Z"/>
    </g>
    <g data-part="globe">
    <path class="gap" d="M6 21 A18 18 0 1 0 42 21 A18 18 0 1 0 6 21 Z"/>
    <path d="M6 21 A18 18 0 1 0 42 21 A18 18 0 1 0 6 21 Z"/>
    <circle class="ko" cx="15" cy="12" r="1.7"/>
    <circle class="ko" cx="31" cy="10" r="1.7"/>
    <circle class="ko" cx="35" cy="19" r="1.7"/>
    <circle class="ko" cx="12" cy="21" r="1.7"/>
    </g>
    <g data-part="tree">
    <path class="gap" d="M24 9 L33 22 H29 L35 31 H13 L19 22 H15 Z"/>
    <path d="M24 9 L33 22 H29 L35 31 H13 L19 22 H15 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="base">
    <path class="s ac" d="M10 37 H38 L41 44.4 H7 Z"/>
    </g>
    <g data-part="globe">
    <path class="s" d="M6 21 A18 18 0 1 0 42 21 A18 18 0 1 0 6 21 Z"/>
    <circle class="dot" cx="15" cy="12" r="1.44"/>
    <circle class="dot" cx="31" cy="10" r="1.44"/>
    <circle class="dot" cx="35" cy="19" r="1.44"/>
    <circle class="dot" cx="12" cy="21" r="1.44"/>
    </g>
    <g data-part="tree">
    <path class="s ac" d="M24 9 L33 22 H29 L35 31 H13 L19 22 H15 Z"/>
    </g>
    </g>`,
  pen: { 0: "M39.7 40.7 L8.3 40.7", 1: [60.8, 7.4] },
  parts: { all: null, base: "all", globe: "all", tree: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "shaker" },
  ],
};
