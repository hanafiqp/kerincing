// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sea-view", label: "Sea view", group: "Beds & views", story: "Worth the extra money", color: "#7CCBFF", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["scene"], back: ["frame", "sill"], top: ["sun", "sea"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#C98A3A"/>
    </g>
    <g data-part="scene">
    <path class="sh" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#609bc9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#7CCBFF"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M25.4 16.6 A4.6 4.6 0 1 0 34.6 16.6 A4.6 4.6 0 1 0 25.4 16.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25.4 16.6 A4.6 4.6 0 1 0 34.6 16.6 A4.6 4.6 0 1 0 25.4 16.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="sea">
    <path class="sh" d="M8 25 C11 22 14 22 16.6 25 C19 27.6 22 27.6 24.4 25 C27 22 30 22 32.4 25 C34.6 27.4 37 27.6 40 25 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 25 C11 22 14 22 16.6 25 C19 27.6 22 27.6 24.4 25 C27 22 30 22 32.4 25 C34.6 27.4 37 27.6 40 25 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z" fill="#4A90FF"/>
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
    <g data-part="sun">
    <path class="gap" d="M25.4 16.6 A4.6 4.6 0 1 0 34.6 16.6 A4.6 4.6 0 1 0 25.4 16.6 Z"/>
    <path d="M25.4 16.6 A4.6 4.6 0 1 0 34.6 16.6 A4.6 4.6 0 1 0 25.4 16.6 Z"/>
    </g>
    <g data-part="sea">
    <path class="gap" d="M8 25 C11 22 14 22 16.6 25 C19 27.6 22 27.6 24.4 25 C27 22 30 22 32.4 25 C34.6 27.4 37 27.6 40 25 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
    <path d="M8 25 C11 22 14 22 16.6 25 C19 27.6 22 27.6 24.4 25 C27 22 30 22 32.4 25 C34.6 27.4 37 27.6 40 25 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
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
    <g data-part="sun">
    <path class="s ac" d="M25.4 16.6 A4.6 4.6 0 1 0 34.6 16.6 A4.6 4.6 0 1 0 25.4 16.6 Z"/>
    </g>
    <g data-part="sea">
    <path class="s ac" d="M8 25 C11 22 14 22 16.6 25 C19 27.6 22 27.6 24.4 25 C27 22 30 22 32.4 25 C34.6 27.4 37 27.6 40 25 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
    </g>
    <g data-part="sill">
    <path class="s ac" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 4: "M4.2 43 L43.8 43" },
  parts: { frame: null, scene: null, sun: null, sea: null, sill: null },
  motion: [
    { verb: "slide", part: "sun", by: [0, -2], hold: 50, sfx: "water" },
  ],
};
