// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "git-stash", label: "Git stash", group: "Developer", story: "Tucks changes away", color: "#8B5CF6", accent: "#FF8A3D",
  body: "wood", size: 0.6,
  glass: { front: ["box"], back: ["change"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M5 24 H43 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5 24 H43 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 Z" fill="#8B5CF6"/>
    <path d="M18 32 L30 32" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="change">
    <path class="sh" d="M21.5 4 A2.5 2.5 0 0 1 26.5 4 L26.5 18 A2.5 2.5 0 0 1 21.5 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21.5 4 A2.5 2.5 0 0 1 26.5 4 L26.5 18 A2.5 2.5 0 0 1 21.5 18 Z" fill="#FF8A3D"/>
    <path class="sh" d="M24.56 21.94 Q24 23 23.44 21.94 L19.16 13.86 Q18.6 12.8 19.8 12.8 L28.2 12.8 Q29.4 12.8 28.84 13.86 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24.56 21.94 Q24 23 23.44 21.94 L19.16 13.86 Q18.6 12.8 19.8 12.8 L28.2 12.8 Q29.4 12.8 28.84 13.86 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M5 24 H43 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 Z"/>
    <path d="M5 24 H43 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 Z"/>
    <path class="ko" d="M18 32.14 Q18 33.84 19.7 33.84 L28.3 33.84 Q30 33.84 30 32.14 L30 31.86 Q30 30.16 28.3 30.16 L19.7 30.16 Q18 30.16 18 31.86 Z"/>
    </g>
    <g data-part="change">
    <path class="gap" d="M21.5 4 A2.5 2.5 0 0 1 26.5 4 L26.5 18 A2.5 2.5 0 0 1 21.5 18 Z"/>
    <path d="M21.5 4 A2.5 2.5 0 0 1 26.5 4 L26.5 18 A2.5 2.5 0 0 1 21.5 18 Z"/>
    <path class="gap" d="M24.56 21.94 Q24 23 23.44 21.94 L19.16 13.86 Q18.6 12.8 19.8 12.8 L28.2 12.8 Q29.4 12.8 28.84 13.86 Z"/>
    <path d="M24.56 21.94 Q24 23 23.44 21.94 L19.16 13.86 Q18.6 12.8 19.8 12.8 L28.2 12.8 Q29.4 12.8 28.84 13.86 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M5 24 H43 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 Z"/>
    <path d="M18 32 L30 32"/>
    </g>
    <g data-part="change">
    <path class="s ac" d="M21.5 4 A2.5 2.5 0 0 1 26.5 4 L26.5 18 A2.5 2.5 0 0 1 21.5 18 Z"/>
    <path class="s ac" d="M24.56 21.94 Q24 23 23.44 21.94 L19.16 13.86 Q18.6 12.8 19.8 12.8 L28.2 12.8 Q29.4 12.8 28.84 13.86 Z"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 2: "M24 3 L24 19", 3: "M24 19 L24.13 20.84 M19.68 13.79 L24.13 20.84 L28.43 13.91" },
  parts: { box: null, change: null },
  motion: [
    { verb: "slide", part: "change", by: [0, 5], hold: 50, material: "drawer" },
  ],
};
