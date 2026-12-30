// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-key", label: "Car key", group: "Car parts", story: "Chirps and unlocks", color: "#4A90FF", accent: "#7C8DB5",
  body: "plastic", size: 0.2,
  glass: { front: ["fob"], back: ["blade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M20 24 H27 V41 L23.4 45 L20 41.6 V38 L22 36 L20 34 V31 L22 29 L20 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20 24 H27 V41 L23.4 45 L20 41.6 V38 L22 36 L20 34 V31 L22 29 L20 27 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="fob">
    <path class="sh" d="M15 3.4 H32 A4 4 0 0 1 36 7.4 V20 A7 7 0 0 1 29 27 H18 A7 7 0 0 1 11 20 V7.4 A4 4 0 0 1 15 3.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15 3.4 H32 A4 4 0 0 1 36 7.4 V20 A7 7 0 0 1 29 27 H18 A7 7 0 0 1 11 20 V7.4 A4 4 0 0 1 15 3.4 Z" fill="#4A90FF"/>
    <circle cx="18" cy="11" r="2.4" fill="#fff"/>
    <circle cx="29" cy="11" r="2.4" fill="#fff"/>
    <circle cx="23.5" cy="19" r="2.4" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M20 24 H27 V41 L23.4 45 L20 41.6 V38 L22 36 L20 34 V31 L22 29 L20 27 Z"/>
    <path d="M20 24 H27 V41 L23.4 45 L20 41.6 V38 L22 36 L20 34 V31 L22 29 L20 27 Z"/>
    </g>
    <g data-part="fob">
    <path class="gap" d="M15 3.4 H32 A4 4 0 0 1 36 7.4 V20 A7 7 0 0 1 29 27 H18 A7 7 0 0 1 11 20 V7.4 A4 4 0 0 1 15 3.4 Z"/>
    <path d="M15 3.4 H32 A4 4 0 0 1 36 7.4 V20 A7 7 0 0 1 29 27 H18 A7 7 0 0 1 11 20 V7.4 A4 4 0 0 1 15 3.4 Z"/>
    <circle class="ko" cx="18" cy="11" r="2.4"/>
    <circle class="ko" cx="29" cy="11" r="2.4"/>
    <circle class="ko" cx="23.5" cy="19" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s ac" d="M20 24 H27 V41 L23.4 45 L20 41.6 V38 L22 36 L20 34 V31 L22 29 L20 27 Z"/>
    </g>
    <g data-part="fob">
    <path class="s" d="M15 3.4 H32 A4 4 0 0 1 36 7.4 V20 A7 7 0 0 1 29 27 H18 A7 7 0 0 1 11 20 V7.4 A4 4 0 0 1 15 3.4 Z"/>
    <circle class="dot" cx="18" cy="11" r="2.04"/>
    <circle class="dot" cx="29" cy="11" r="2.04"/>
    <circle class="dot" cx="23.5" cy="19" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: "M23.5 25.19 L23.5 26.39 L23.5 31.46 L23.5 33.54 L23.5 38.61 L23.5 39.55 L21.62 41.52", 1: [24.8, 6.4] },
  parts: { all: null, blade: "all", fob: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [23.5, 8], style: "rattle", amp: 11, cycles: 3, tone: "none", sfx: "beep" },
  ],
};
