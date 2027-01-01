// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "es-campur", label: "Es campur", group: "Indonesia", story: "Every color at once", color: "#FF5263", accent: "#16B8C4",
  body: "glass", size: 0.5,
  glass: { front: ["bowl"], back: ["ice"], top: ["syrup"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ice">
    <path class="sh" d="M6 21 C6 9 15 3.4 24 3.4 C33 3.4 42 9 42 21 Z" fill="#92abc9" transform="translate(0 1.6)"/>
    <path d="M6 21 C6 9 15 3.4 24 3.4 C33 3.4 42 9 42 21 Z" fill="#BFE0FF"/>
    </g>
    <g data-part="syrup">
    <path class="sh" d="M13 12 C17 4 31 4 35 12 C35 17 31 15 29 13 C27 18 23 18 22 14 C19 18 13 18 13 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 12 C17 4 31 4 35 12 C35 17 31 15 29 13 C27 18 23 18 22 14 C19 18 13 18 13 12 Z" fill="#FF5263"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M3 23 H45 C45 33 38 39 32 40.4 V44.6 H16 V40.4 C10 39 3 33 3 23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 23 H45 C45 33 38 39 32 40.4 V44.6 H16 V40.4 C10 39 3 33 3 23 Z" fill="#16B8C4"/>
    <circle cx="14" cy="30" r="2" fill="#fff"/>
    <circle cx="24" cy="32" r="2" fill="#fff"/>
    <circle cx="34" cy="30" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ice">
    <path class="gap" d="M6 21 C6 9 15 3.4 24 3.4 C33 3.4 42 9 42 21 Z"/>
    <path d="M6 21 C6 9 15 3.4 24 3.4 C33 3.4 42 9 42 21 Z"/>
    </g>
    <g data-part="syrup">
    <path class="gap" d="M13 12 C17 4 31 4 35 12 C35 17 31 15 29 13 C27 18 23 18 22 14 C19 18 13 18 13 12 Z"/>
    <path d="M13 12 C17 4 31 4 35 12 C35 17 31 15 29 13 C27 18 23 18 22 14 C19 18 13 18 13 12 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M3 23 H45 C45 33 38 39 32 40.4 V44.6 H16 V40.4 C10 39 3 33 3 23 Z"/>
    <path d="M3 23 H45 C45 33 38 39 32 40.4 V44.6 H16 V40.4 C10 39 3 33 3 23 Z"/>
    <circle class="ko" cx="14" cy="30" r="2"/>
    <circle class="ko" cx="24" cy="32" r="2"/>
    <circle class="ko" cx="34" cy="30" r="2"/>
    </g>`,
  line: `
    <g data-part="ice">
    <path class="s ac" d="M6 21 C6 9 15 3.4 24 3.4 C33 3.4 42 9 42 21 Z"/>
    </g>
    <g data-part="syrup">
    <path class="s" d="M13 12 C17 4 31 4 35 12 C35 17 31 15 29 13 C27 18 23 18 22 14 C19 18 13 18 13 12 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s ac" d="M3 23 H45 C45 33 38 39 32 40.4 V44.6 H16 V40.4 C10 39 3 33 3 23 Z"/>
    <circle class="dot" cx="14" cy="30" r="1.7"/>
    <circle class="dot" cx="24" cy="32" r="1.7"/>
    <circle class="dot" cx="34" cy="30" r="1.7"/>
    </g>`,
  pen: { 0: [42.2, 6.6], 2: [46.4, 7.4] },
  parts: { ice: null, syrup: null, bowl: null },
  motion: [
    { verb: "slide", part: "ice", by: [0, -2], hold: 50, sfx: "ice" },
    { verb: "slide", part: "syrup", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
