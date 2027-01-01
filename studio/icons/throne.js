// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "throne", label: "Throne", group: "Tales & fantasy", story: "Do not sit on it", color: "#FF5263", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["pad", "seat", "arms"], back: ["back"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M11 32 V11 L16 14 L20 6 L24 11 L28 6 L32 14 L37 11 V32 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11 32 V11 L16 14 L20 6 L24 11 L28 6 L32 14 L37 11 V32 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="pad">
    <path class="sh" d="M19 17 H29 A3 3 0 0 1 32 20 V29 A3 3 0 0 1 29 32 H19 A3 3 0 0 1 16 29 V20 A3 3 0 0 1 19 17 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19 17 H29 A3 3 0 0 1 32 20 V29 A3 3 0 0 1 29 32 H19 A3 3 0 0 1 16 29 V20 A3 3 0 0 1 19 17 Z" fill="#FF5263"/>
    </g>
    <g data-part="seat">
    <path class="sh" d="M11 29 H37 A3 3 0 0 1 40 32 V34 A3 3 0 0 1 37 37 H11 A3 3 0 0 1 8 34 V32 A3 3 0 0 1 11 29 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 29 H37 A3 3 0 0 1 40 32 V34 A3 3 0 0 1 37 37 H11 A3 3 0 0 1 8 34 V32 A3 3 0 0 1 11 29 Z" fill="#FF5263"/>
    </g>
    <g data-part="arms">
    <path class="sh" d="M5.5 22 A2.5 2.5 0 0 1 10.5 22 L10.5 44 A2.5 2.5 0 0 1 5.5 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.5 22 A2.5 2.5 0 0 1 10.5 22 L10.5 44 A2.5 2.5 0 0 1 5.5 44 Z" fill="#FFBE2E"/>
    <path class="sh" d="M37.5 22 A2.5 2.5 0 0 1 42.5 22 L42.5 44 A2.5 2.5 0 0 1 37.5 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37.5 22 A2.5 2.5 0 0 1 42.5 22 L42.5 44 A2.5 2.5 0 0 1 37.5 44 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M11 32 V11 L16 14 L20 6 L24 11 L28 6 L32 14 L37 11 V32 Z"/>
    <path d="M11 32 V11 L16 14 L20 6 L24 11 L28 6 L32 14 L37 11 V32 Z"/>
    </g>
    <g data-part="pad">
    <path class="gap" d="M19 17 H29 A3 3 0 0 1 32 20 V29 A3 3 0 0 1 29 32 H19 A3 3 0 0 1 16 29 V20 A3 3 0 0 1 19 17 Z"/>
    <path d="M19 17 H29 A3 3 0 0 1 32 20 V29 A3 3 0 0 1 29 32 H19 A3 3 0 0 1 16 29 V20 A3 3 0 0 1 19 17 Z"/>
    </g>
    <g data-part="seat">
    <path class="gap" d="M11 29 H37 A3 3 0 0 1 40 32 V34 A3 3 0 0 1 37 37 H11 A3 3 0 0 1 8 34 V32 A3 3 0 0 1 11 29 Z"/>
    <path d="M11 29 H37 A3 3 0 0 1 40 32 V34 A3 3 0 0 1 37 37 H11 A3 3 0 0 1 8 34 V32 A3 3 0 0 1 11 29 Z"/>
    </g>
    <g data-part="arms">
    <path class="gap" d="M5.5 22 A2.5 2.5 0 0 1 10.5 22 L10.5 44 A2.5 2.5 0 0 1 5.5 44 Z"/>
    <path d="M5.5 22 A2.5 2.5 0 0 1 10.5 22 L10.5 44 A2.5 2.5 0 0 1 5.5 44 Z"/>
    <path class="gap" d="M37.5 22 A2.5 2.5 0 0 1 42.5 22 L42.5 44 A2.5 2.5 0 0 1 37.5 44 Z"/>
    <path d="M37.5 22 A2.5 2.5 0 0 1 42.5 22 L42.5 44 A2.5 2.5 0 0 1 37.5 44 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M11 32 V11 L16 14 L20 6 L24 11 L28 6 L32 14 L37 11 V32 Z"/>
    </g>
    <g data-part="pad">
    <path class="s" d="M19 17 H29 A3 3 0 0 1 32 20 V29 A3 3 0 0 1 29 32 H19 A3 3 0 0 1 16 29 V20 A3 3 0 0 1 19 17 Z"/>
    </g>
    <g data-part="seat">
    <path class="s" d="M11 29 H37 A3 3 0 0 1 40 32 V34 A3 3 0 0 1 37 37 H11 A3 3 0 0 1 8 34 V32 A3 3 0 0 1 11 29 Z"/>
    </g>
    <g data-part="arms">
    <path class="s ac" d="M5.5 22 A2.5 2.5 0 0 1 10.5 22 L10.5 44 A2.5 2.5 0 0 1 5.5 44 Z"/>
    <path class="s ac" d="M37.5 22 A2.5 2.5 0 0 1 42.5 22 L42.5 44 A2.5 2.5 0 0 1 37.5 44 Z"/>
    </g>`,
  pen: { 1: [2, 6.2], 2: [42.2, 6.2], 3: "M8 21 L8 45", 4: "M40 21 L40 45" },
  parts: { back: null, pad: null, seat: null, arms: null },
  motion: [
    { verb: "press", part: "seat", depth: 1.8, sfx: "brass" },
  ],
};
