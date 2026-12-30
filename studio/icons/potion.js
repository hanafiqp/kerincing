// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "potion", label: "Potion", group: "Games & toys", story: "Fizzes green", color: "#2FC274", accent: "#C98A3A",
  body: "glass", size: 0.4,
  glass: { front: ["flask"], back: ["cork"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cork">
    <path class="sh" d="M20 2.6 H28 A2 2 0 0 1 30 4.6 V8.6 A2 2 0 0 1 28 10.6 H20 A2 2 0 0 1 18 8.6 V4.6 A2 2 0 0 1 20 2.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M20 2.6 H28 A2 2 0 0 1 30 4.6 V8.6 A2 2 0 0 1 28 10.6 H20 A2 2 0 0 1 18 8.6 V4.6 A2 2 0 0 1 20 2.6 Z" fill="#C98A3A"/>
    </g>
    <g data-part="flask">
    <path class="sh" d="M19 11.6 H29 V19 C37 22 41 28 41 33 A11.4 11.4 0 0 1 29.6 44.4 H18.4 A11.4 11.4 0 0 1 7 33 C7 28 11 22 19 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 11.6 H29 V19 C37 22 41 28 41 33 A11.4 11.4 0 0 1 29.6 44.4 H18.4 A11.4 11.4 0 0 1 7 33 C7 28 11 22 19 19 Z" fill="#2FC274"/>
    <circle cx="19" cy="33" r="2.6" fill="#fff"/>
    <circle cx="28" cy="28.4" r="2" fill="#fff"/>
    <circle cx="30" cy="36" r="2.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cork">
    <path class="gap" d="M20 2.6 H28 A2 2 0 0 1 30 4.6 V8.6 A2 2 0 0 1 28 10.6 H20 A2 2 0 0 1 18 8.6 V4.6 A2 2 0 0 1 20 2.6 Z"/>
    <path d="M20 2.6 H28 A2 2 0 0 1 30 4.6 V8.6 A2 2 0 0 1 28 10.6 H20 A2 2 0 0 1 18 8.6 V4.6 A2 2 0 0 1 20 2.6 Z"/>
    </g>
    <g data-part="flask">
    <path class="gap" d="M19 11.6 H29 V19 C37 22 41 28 41 33 A11.4 11.4 0 0 1 29.6 44.4 H18.4 A11.4 11.4 0 0 1 7 33 C7 28 11 22 19 19 Z"/>
    <path d="M19 11.6 H29 V19 C37 22 41 28 41 33 A11.4 11.4 0 0 1 29.6 44.4 H18.4 A11.4 11.4 0 0 1 7 33 C7 28 11 22 19 19 Z"/>
    <circle class="ko" cx="19" cy="33" r="2.6"/>
    <circle class="ko" cx="28" cy="28.4" r="2"/>
    <circle class="ko" cx="30" cy="36" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cork">
    <path class="s ac" d="M20 2.6 H28 A2 2 0 0 1 30 4.6 V8.6 A2 2 0 0 1 28 10.6 H20 A2 2 0 0 1 18 8.6 V4.6 A2 2 0 0 1 20 2.6 Z"/>
    </g>
    <g data-part="flask">
    <path class="s" d="M19 11.6 H29 V19 C37 22 41 28 41 33 A11.4 11.4 0 0 1 29.6 44.4 H18.4 A11.4 11.4 0 0 1 7 33 C7 28 11 22 19 19 Z"/>
    <circle class="dot" cx="19" cy="33" r="2.21"/>
    <circle class="dot" cx="28" cy="28.4" r="1.7"/>
    <circle class="dot" cx="30" cy="36" r="2.38"/>
    </g>
    </g>`,
  pen: { 1: [19.4, 7.4] },
  parts: { all: null, cork: "all", flask: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
