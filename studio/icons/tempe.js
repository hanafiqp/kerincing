// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tempe", label: "Tempe", group: "Indonesia", story: "Everybody's favourite, really", color: "#D9B26A", accent: "#2FC274",
  body: "food", size: 0.5,
  glass: { front: ["slab"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="slab">
    <path class="sh" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z" fill="#a5895b" transform="translate(0 1.6)"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z" fill="#D9B26A"/>
    <circle cx="11" cy="19" r="2.6" fill="#fff"/>
    <circle cx="20" cy="17.6" r="2.6" fill="#fff"/>
    <circle cx="29" cy="19.6" r="2.6" fill="#fff"/>
    <circle cx="37.6" cy="18" r="2.6" fill="#fff"/>
    <circle cx="14.6" cy="27.6" r="2.6" fill="#fff"/>
    <circle cx="24" cy="28.6" r="2.6" fill="#fff"/>
    <circle cx="33.6" cy="27.4" r="2.6" fill="#fff"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M5 41 C16 35 32 35 43 41 C32 46 16 46 5 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5 41 C16 35 32 35 43 41 C32 46 16 46 5 41 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="slab">
    <path class="gap" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <circle class="ko" cx="11" cy="19" r="2.6"/>
    <circle class="ko" cx="20" cy="17.6" r="2.6"/>
    <circle class="ko" cx="29" cy="19.6" r="2.6"/>
    <circle class="ko" cx="37.6" cy="18" r="2.6"/>
    <circle class="ko" cx="14.6" cy="27.6" r="2.6"/>
    <circle class="ko" cx="24" cy="28.6" r="2.6"/>
    <circle class="ko" cx="33.6" cy="27.4" r="2.6"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M5 41 C16 35 32 35 43 41 C32 46 16 46 5 41 Z"/>
    <path d="M5 41 C16 35 32 35 43 41 C32 46 16 46 5 41 Z"/>
    </g>`,
  line: `
    <g data-part="slab">
    <path class="s" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <circle class="dot" cx="11" cy="19" r="2.21"/>
    <circle class="dot" cx="20" cy="17.6" r="2.21"/>
    <circle class="dot" cx="29" cy="19.6" r="2.21"/>
    <circle class="dot" cx="37.6" cy="18" r="2.21"/>
    <circle class="dot" cx="14.6" cy="27.6" r="2.21"/>
    <circle class="dot" cx="24" cy="28.6" r="2.21"/>
    <circle class="dot" cx="33.6" cy="27.4" r="2.21"/>
    </g>
    <g data-part="leaf">
    <path class="s ac" d="M5 41 C16 35 32 35 43 41 C32 46 16 46 5 41 Z"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { slab: null, leaf: null },
  motion: [
    { verb: "press", part: "slab", depth: 2, sfx: "sizzle" },
  ],
};
