// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wheel-valve", label: "Wheel valve", group: "More tools", story: "Turns on the flow", color: "#FF5263", accent: "#7C8DB5",
  body: "metal", size: 1,
  glass: { front: ["wheel"], back: ["pipe"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pipe">
    <path class="sh" d="M5.8 31 H42.2 A2.4 2.4 0 0 1 44.6 33.4 V38.6 A2.4 2.4 0 0 1 42.2 41 H5.8 A2.4 2.4 0 0 1 3.4 38.6 V33.4 A2.4 2.4 0 0 1 5.8 31 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5.8 31 H42.2 A2.4 2.4 0 0 1 44.6 33.4 V38.6 A2.4 2.4 0 0 1 42.2 41 H5.8 A2.4 2.4 0 0 1 3.4 38.6 V33.4 A2.4 2.4 0 0 1 5.8 31 Z" fill="#7C8DB5"/>
    <path class="sh" d="M21.4 22 H26.6 A1.4 1.4 0 0 1 28 23.4 V32.6 A1.4 1.4 0 0 1 26.6 34 H21.4 A1.4 1.4 0 0 1 20 32.6 V23.4 A1.4 1.4 0 0 1 21.4 22 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.4 22 H26.6 A1.4 1.4 0 0 1 28 23.4 V32.6 A1.4 1.4 0 0 1 26.6 34 H21.4 A1.4 1.4 0 0 1 20 32.6 V23.4 A1.4 1.4 0 0 1 21.4 22 Z" fill="#7C8DB5"/>
    <path class="sh" d="M8 28 H10.4 A2 2 0 0 1 12.4 30 V42 A2 2 0 0 1 10.4 44 H8 A2 2 0 0 1 6 42 V30 A2 2 0 0 1 8 28 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 28 H10.4 A2 2 0 0 1 12.4 30 V42 A2 2 0 0 1 10.4 44 H8 A2 2 0 0 1 6 42 V30 A2 2 0 0 1 8 28 Z" fill="#7C8DB5"/>
    <path class="sh" d="M37.6 28 H40 A2 2 0 0 1 42 30 V42 A2 2 0 0 1 40 44 H37.6 A2 2 0 0 1 35.6 42 V30 A2 2 0 0 1 37.6 28 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37.6 28 H40 A2 2 0 0 1 42 30 V42 A2 2 0 0 1 40 44 H37.6 A2 2 0 0 1 35.6 42 V30 A2 2 0 0 1 37.6 28 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="wheel">
    <path class="sh" d="M13 14 A11 11 0 1 0 35 14 A11 11 0 1 0 13 14 Z M24 7.6 A6.4 6.4 0 1 1 24 20.4 A6.4 6.4 0 1 1 24 7.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 14 A11 11 0 1 0 35 14 A11 11 0 1 0 13 14 Z M24 7.6 A6.4 6.4 0 1 1 24 20.4 A6.4 6.4 0 1 1 24 7.6 Z" fill="#FF5263"/>
    <path class="sh" d="M20.6 14 A3.4 3.4 0 1 0 27.4 14 A3.4 3.4 0 1 0 20.6 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.6 14 A3.4 3.4 0 1 0 27.4 14 A3.4 3.4 0 1 0 20.6 14 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pipe">
    <path class="gap" d="M5.8 31 H42.2 A2.4 2.4 0 0 1 44.6 33.4 V38.6 A2.4 2.4 0 0 1 42.2 41 H5.8 A2.4 2.4 0 0 1 3.4 38.6 V33.4 A2.4 2.4 0 0 1 5.8 31 Z"/>
    <path d="M5.8 31 H42.2 A2.4 2.4 0 0 1 44.6 33.4 V38.6 A2.4 2.4 0 0 1 42.2 41 H5.8 A2.4 2.4 0 0 1 3.4 38.6 V33.4 A2.4 2.4 0 0 1 5.8 31 Z"/>
    <path class="gap" d="M21.4 22 H26.6 A1.4 1.4 0 0 1 28 23.4 V32.6 A1.4 1.4 0 0 1 26.6 34 H21.4 A1.4 1.4 0 0 1 20 32.6 V23.4 A1.4 1.4 0 0 1 21.4 22 Z"/>
    <path d="M21.4 22 H26.6 A1.4 1.4 0 0 1 28 23.4 V32.6 A1.4 1.4 0 0 1 26.6 34 H21.4 A1.4 1.4 0 0 1 20 32.6 V23.4 A1.4 1.4 0 0 1 21.4 22 Z"/>
    <path class="gap" d="M8 28 H10.4 A2 2 0 0 1 12.4 30 V42 A2 2 0 0 1 10.4 44 H8 A2 2 0 0 1 6 42 V30 A2 2 0 0 1 8 28 Z"/>
    <path d="M8 28 H10.4 A2 2 0 0 1 12.4 30 V42 A2 2 0 0 1 10.4 44 H8 A2 2 0 0 1 6 42 V30 A2 2 0 0 1 8 28 Z"/>
    <path class="gap" d="M37.6 28 H40 A2 2 0 0 1 42 30 V42 A2 2 0 0 1 40 44 H37.6 A2 2 0 0 1 35.6 42 V30 A2 2 0 0 1 37.6 28 Z"/>
    <path d="M37.6 28 H40 A2 2 0 0 1 42 30 V42 A2 2 0 0 1 40 44 H37.6 A2 2 0 0 1 35.6 42 V30 A2 2 0 0 1 37.6 28 Z"/>
    </g>
    <g data-part="wheel">
    <path class="gap" d="M13 14 A11 11 0 1 0 35 14 A11 11 0 1 0 13 14 Z M24 7.6 A6.4 6.4 0 1 1 24 20.4 A6.4 6.4 0 1 1 24 7.6 Z"/>
    <path d="M13 14 A11 11 0 1 0 35 14 A11 11 0 1 0 13 14 Z M24 7.6 A6.4 6.4 0 1 1 24 20.4 A6.4 6.4 0 1 1 24 7.6 Z"/>
    <path class="gap" d="M20.6 14 A3.4 3.4 0 1 0 27.4 14 A3.4 3.4 0 1 0 20.6 14 Z"/>
    <path d="M20.6 14 A3.4 3.4 0 1 0 27.4 14 A3.4 3.4 0 1 0 20.6 14 Z"/>
    </g>`,
  line: `
    <g data-part="pipe">
    <path class="s ac" d="M5.8 31 H42.2 A2.4 2.4 0 0 1 44.6 33.4 V38.6 A2.4 2.4 0 0 1 42.2 41 H5.8 A2.4 2.4 0 0 1 3.4 38.6 V33.4 A2.4 2.4 0 0 1 5.8 31 Z"/>
    <path class="s ac" d="M21.4 22 H26.6 A1.4 1.4 0 0 1 28 23.4 V32.6 A1.4 1.4 0 0 1 26.6 34 H21.4 A1.4 1.4 0 0 1 20 32.6 V23.4 A1.4 1.4 0 0 1 21.4 22 Z"/>
    <path class="s ac" d="M8 28 H10.4 A2 2 0 0 1 12.4 30 V42 A2 2 0 0 1 10.4 44 H8 A2 2 0 0 1 6 42 V30 A2 2 0 0 1 8 28 Z"/>
    <path class="s ac" d="M37.6 28 H40 A2 2 0 0 1 42 30 V42 A2 2 0 0 1 40 44 H37.6 A2 2 0 0 1 35.6 42 V30 A2 2 0 0 1 37.6 28 Z"/>
    </g>
    <g data-part="wheel">
    <path class="s" d="M13 14 A11 11 0 1 0 35 14 A11 11 0 1 0 13 14 Z M24 7.6 A6.4 6.4 0 1 1 24 20.4 A6.4 6.4 0 1 1 24 7.6 Z"/>
    <path class="s" d="M20.6 14 A3.4 3.4 0 1 0 27.4 14 A3.4 3.4 0 1 0 20.6 14 Z"/>
    </g>`,
  parts: { pipe: null, wheel: null },
  motion: [
    { verb: "spin", part: "wheel", pivot: [24, 14], turns: 0.5, duration: 700, sfx: "water" },
  ],
};
