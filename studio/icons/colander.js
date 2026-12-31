// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "colander", label: "Colander", group: "Kitchen things", story: "Shakes off the water", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 0.6,
  glass: { front: ["bowl"], back: ["feet"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="feet">
    <path class="sh" d="M18.4 38 H29.6 A2.4 2.4 0 0 1 32 40.4 V42 A2.4 2.4 0 0 1 29.6 44.4 H18.4 A2.4 2.4 0 0 1 16 42 V40.4 A2.4 2.4 0 0 1 18.4 38 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.4 38 H29.6 A2.4 2.4 0 0 1 32 40.4 V42 A2.4 2.4 0 0 1 29.6 44.4 H18.4 A2.4 2.4 0 0 1 16 42 V40.4 A2.4 2.4 0 0 1 18.4 38 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M6 17 H42 C42 30 34 39 24 39 C14 39 6 30 6 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6 17 H42 C42 30 34 39 24 39 C14 39 6 30 6 17 Z" fill="#16B8C4"/>
    <path class="sh" d="M5.6 12 H42.4 A3 3 0 0 1 45.4 15 V16 A3 3 0 0 1 42.4 19 H5.6 A3 3 0 0 1 2.6 16 V15 A3 3 0 0 1 5.6 12 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.6 12 H42.4 A3 3 0 0 1 45.4 15 V16 A3 3 0 0 1 42.4 19 H5.6 A3 3 0 0 1 2.6 16 V15 A3 3 0 0 1 5.6 12 Z" fill="#16B8C4"/>
    <circle cx="17" cy="25" r="2" fill="#fff"/>
    <circle cx="24" cy="25" r="2" fill="#fff"/>
    <circle cx="31" cy="25" r="2" fill="#fff"/>
    <circle cx="20.4" cy="31.6" r="2" fill="#fff"/>
    <circle cx="27.6" cy="31.6" r="2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="feet">
    <path class="gap" d="M18.4 38 H29.6 A2.4 2.4 0 0 1 32 40.4 V42 A2.4 2.4 0 0 1 29.6 44.4 H18.4 A2.4 2.4 0 0 1 16 42 V40.4 A2.4 2.4 0 0 1 18.4 38 Z"/>
    <path d="M18.4 38 H29.6 A2.4 2.4 0 0 1 32 40.4 V42 A2.4 2.4 0 0 1 29.6 44.4 H18.4 A2.4 2.4 0 0 1 16 42 V40.4 A2.4 2.4 0 0 1 18.4 38 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M6 17 H42 C42 30 34 39 24 39 C14 39 6 30 6 17 Z"/>
    <path d="M6 17 H42 C42 30 34 39 24 39 C14 39 6 30 6 17 Z"/>
    <path class="gap" d="M5.6 12 H42.4 A3 3 0 0 1 45.4 15 V16 A3 3 0 0 1 42.4 19 H5.6 A3 3 0 0 1 2.6 16 V15 A3 3 0 0 1 5.6 12 Z"/>
    <path d="M5.6 12 H42.4 A3 3 0 0 1 45.4 15 V16 A3 3 0 0 1 42.4 19 H5.6 A3 3 0 0 1 2.6 16 V15 A3 3 0 0 1 5.6 12 Z"/>
    <circle class="ko" cx="17" cy="25" r="2"/>
    <circle class="ko" cx="24" cy="25" r="2"/>
    <circle class="ko" cx="31" cy="25" r="2"/>
    <circle class="ko" cx="20.4" cy="31.6" r="2"/>
    <circle class="ko" cx="27.6" cy="31.6" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="feet">
    <path class="s ac" d="M18.4 38 H29.6 A2.4 2.4 0 0 1 32 40.4 V42 A2.4 2.4 0 0 1 29.6 44.4 H18.4 A2.4 2.4 0 0 1 16 42 V40.4 A2.4 2.4 0 0 1 18.4 38 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M6 17 H42 C42 30 34 39 24 39 C14 39 6 30 6 17 Z"/>
    <path class="s" d="M5.6 12 H42.4 A3 3 0 0 1 45.4 15 V16 A3 3 0 0 1 42.4 19 H5.6 A3 3 0 0 1 2.6 16 V15 A3 3 0 0 1 5.6 12 Z"/>
    <circle class="dot" cx="17" cy="25" r="1.7"/>
    <circle class="dot" cx="24" cy="25" r="1.7"/>
    <circle class="dot" cx="31" cy="25" r="1.7"/>
    <circle class="dot" cx="20.4" cy="31.6" r="1.7"/>
    <circle class="dot" cx="27.6" cy="31.6" r="1.7"/>
    </g>
    </g>`,
  pen: { 1: [42.2, 7], 2: "M44.1 15.5 L3.9 15.5" },
  parts: { all: null, feet: "all", bowl: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "water" },
  ],
};
