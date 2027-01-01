// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "city-view", label: "City view", group: "Beds & views", story: "All those little lights", color: "#26315C", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["town"], back: ["frame", "scene", "sill"], top: ["moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#C98A3A"/>
    </g>
    <g data-part="scene">
    <path class="sh" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#26315C"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M29.6 14 A3 3 0 1 0 35.6 14 A3 3 0 1 0 29.6 14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29.6 14 A3 3 0 1 0 35.6 14 A3 3 0 1 0 29.6 14 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="town">
    <path class="sh" d="M8 34 V23 H14 V17 H21 V27 H25 V20 H32 V25 H40 V31.6 A2.4 2.4 0 0 1 37.6 34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 34 V23 H14 V17 H21 V27 H25 V20 H32 V25 H40 V31.6 A2.4 2.4 0 0 1 37.6 34 Z" fill="#7C8DB5"/>
    <circle cx="17.6" cy="22" r="1.1" fill="#FFBE2E"/>
    <circle cx="28.4" cy="25" r="1.1" fill="#FFBE2E"/>
    <circle cx="17.6" cy="27" r="1.1" fill="#FFBE2E"/>
    </g>
    <g data-part="sill">
    <path class="sh" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    <g data-part="scene">
    <path class="gap" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M29.6 14 A3 3 0 1 0 35.6 14 A3 3 0 1 0 29.6 14 Z"/>
    <path d="M29.6 14 A3 3 0 1 0 35.6 14 A3 3 0 1 0 29.6 14 Z"/>
    </g>
    <g data-part="town">
    <path class="gap" d="M8 34 V23 H14 V17 H21 V27 H25 V20 H32 V25 H40 V31.6 A2.4 2.4 0 0 1 37.6 34 Z"/>
    <path d="M8 34 V23 H14 V17 H21 V27 H25 V20 H32 V25 H40 V31.6 A2.4 2.4 0 0 1 37.6 34 Z"/>
    <circle class="ko" cx="17.6" cy="22" r="1.1"/>
    <circle class="ko" cx="28.4" cy="25" r="1.1"/>
    <circle class="ko" cx="17.6" cy="27" r="1.1"/>
    </g>
    <g data-part="sill">
    <path class="gap" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    <path d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    <g data-part="scene">
    <path class="s" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="moon">
    <path class="s ac" d="M29.6 14 A3 3 0 1 0 35.6 14 A3 3 0 1 0 29.6 14 Z"/>
    </g>
    <g data-part="town">
    <path class="s ac" d="M8 34 V23 H14 V17 H21 V27 H25 V20 H32 V25 H40 V31.6 A2.4 2.4 0 0 1 37.6 34 Z"/>
    <circle class="dot" cx="17.6" cy="22" r="1.3"/>
    <circle class="dot" cx="28.4" cy="25" r="1.3"/>
    <circle class="dot" cx="17.6" cy="27" r="1.3"/>
    </g>
    <g data-part="sill">
    <path class="s ac" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 7: "M4.2 43 L43.8 43" },
  parts: { frame: null, scene: null, moon: null, town: null, sill: null },
  motion: [
    { verb: "slide", part: "moon", by: [0, -2], hold: 50, sfx: "glow" },
  ],
};
