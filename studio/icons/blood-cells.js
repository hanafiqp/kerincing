// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-cells", label: "Blood cells", group: "Body", story: "Tumble along the vein", color: "#FF5263", accent: "#FF9AA6",
  body: "creature", size: 0.2,
  glass: { front: ["big", "mid"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="big">
    <path class="sh" d="M4 18 A13 13 0 1 0 30 18 A13 13 0 1 0 4 18 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4 18 A13 13 0 1 0 30 18 A13 13 0 1 0 4 18 Z" fill="#FF5263"/>
    <path d="M12 18 A5 5 0 1 0 22 18 A5 5 0 1 0 12 18 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M25 33 A10 10 0 1 0 45 33 A10 10 0 1 0 25 33 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25 33 A10 10 0 1 0 45 33 A10 10 0 1 0 25 33 Z" fill="#FF5263"/>
    <path d="M31.2 33 A3.8 3.8 0 1 0 38.8 33 A3.8 3.8 0 1 0 31.2 33 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M7 38.6 A5.4 5.4 0 1 0 17.8 38.6 A5.4 5.4 0 1 0 7 38.6 Z" fill="#c17787" transform="translate(0 1.6)"/>
    <path d="M7 38.6 A5.4 5.4 0 1 0 17.8 38.6 A5.4 5.4 0 1 0 7 38.6 Z" fill="#FF9AA6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="big">
    <path class="gap" d="M4 18 A13 13 0 1 0 30 18 A13 13 0 1 0 4 18 Z"/>
    <path d="M4 18 A13 13 0 1 0 30 18 A13 13 0 1 0 4 18 Z"/>
    <path class="ko" d="M12 18 A5 5 0 1 0 22 18 A5 5 0 1 0 12 18 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M25 33 A10 10 0 1 0 45 33 A10 10 0 1 0 25 33 Z"/>
    <path d="M25 33 A10 10 0 1 0 45 33 A10 10 0 1 0 25 33 Z"/>
    <path class="ko" d="M31.2 33 A3.8 3.8 0 1 0 38.8 33 A3.8 3.8 0 1 0 31.2 33 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M7 38.6 A5.4 5.4 0 1 0 17.8 38.6 A5.4 5.4 0 1 0 7 38.6 Z"/>
    <path d="M7 38.6 A5.4 5.4 0 1 0 17.8 38.6 A5.4 5.4 0 1 0 7 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="big">
    <path class="s" d="M4 18 A13 13 0 1 0 30 18 A13 13 0 1 0 4 18 Z"/>
    <path class="s lt" d="M12 18 A5 5 0 1 0 22 18 A5 5 0 1 0 12 18 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M25 33 A10 10 0 1 0 45 33 A10 10 0 1 0 25 33 Z"/>
    <path class="s lt" d="M31.2 33 A3.8 3.8 0 1 0 38.8 33 A3.8 3.8 0 1 0 31.2 33 Z"/>
    </g>
    <g data-part="low">
    <path class="s ac" d="M7 38.6 A5.4 5.4 0 1 0 17.8 38.6 A5.4 5.4 0 1 0 7 38.6 Z"/>
    </g>`,
  pen: { 0: [45.2, 6.1], 2: [34.4, 5.6] },
  parts: { big: null, mid: null, low: null },
  motion: [
    { verb: "slide", part: "big", by: [2.4, 1.4], hold: 50, sfx: "bubble" },
    { verb: "slide", part: "mid", by: [-2, -2], hold: 50, sfx: "none", delay: 90 },
    { verb: "slide", part: "low", by: [2, 0], hold: 50, sfx: "none", delay: 160 },
  ],
};
