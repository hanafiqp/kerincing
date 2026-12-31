// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fig", label: "Fig", group: "Fruit basket", story: "Ripe enough to split", color: "#8B5CF6", accent: "#2FC274",
  body: "plant", size: 0.1,
  glass: { front: ["fruit"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 L26.3 11 A2.3 2.3 0 0 1 21.7 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 L26.3 11 A2.3 2.3 0 0 1 21.7 11 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M24 8 C27 15 40 21 40 32 A15.6 13 0 0 1 8 32 C8 21 21 15 24 8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 8 C27 15 40 21 40 32 A15.6 13 0 0 1 8 32 C8 21 21 15 24 8 Z" fill="#8B5CF6"/>
    <path d="M24 20 C28 24 33 27 33 32 A9 7.6 0 0 1 15 32 C15 27 20 24 24 20 Z" fill="#e5dbfd"/>
    <circle cx="21" cy="31" r="1.4" fill="#FF5C93"/>
    <circle cx="27" cy="31" r="1.4" fill="#FF5C93"/>
    <circle cx="24" cy="35.4" r="1.4" fill="#FF5C93"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 L26.3 11 A2.3 2.3 0 0 1 21.7 11 Z"/>
    <path d="M21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 L26.3 11 A2.3 2.3 0 0 1 21.7 11 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M24 8 C27 15 40 21 40 32 A15.6 13 0 0 1 8 32 C8 21 21 15 24 8 Z"/>
    <path d="M24 8 C27 15 40 21 40 32 A15.6 13 0 0 1 8 32 C8 21 21 15 24 8 Z"/>
    <path class="ko" d="M24 20 C28 24 33 27 33 32 A9 7.6 0 0 1 15 32 C15 27 20 24 24 20 Z"/>
    <circle class="ko" cx="21" cy="31" r="1.4"/>
    <circle class="ko" cx="27" cy="31" r="1.4"/>
    <circle class="ko" cx="24" cy="35.4" r="1.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21.7 3.6 A2.3 2.3 0 0 1 26.3 3.6 L26.3 11 A2.3 2.3 0 0 1 21.7 11 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M24 8 C27 15 40 21 40 32 A15.6 13 0 0 1 8 32 C8 21 21 15 24 8 Z"/>
    <path class="s lt" d="M24 20 C28 24 33 27 33 32 A9 7.6 0 0 1 15 32 C15 27 20 24 24 20 Z"/>
    <circle class="dot" cx="21" cy="31" r="1.3"/>
    <circle class="dot" cx="27" cy="31" r="1.3"/>
    <circle class="dot" cx="24" cy="35.4" r="1.3"/>
    </g>
    </g>`,
  pen: { 0: "M24 2.8 L24 11.8", 1: [11, 7.3] },
  parts: { all: null, stem: "all", fruit: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
