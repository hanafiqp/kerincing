// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mountain-view", label: "Mountain view", group: "Beds & views", story: "Snow on the top", color: "#9AD7F5", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["scene"], back: ["frame", "sill"], top: ["cloud", "hills"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#C98A3A"/>
    </g>
    <g data-part="scene">
    <path class="sh" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#76a4c2" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#9AD7F5"/>
    </g>
    <g data-part="cloud">
    <path class="sh" d="M13 16 A2 2 0 0 1 13 12 L18 12 A2 2 0 0 1 18 16 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M13 16 A2 2 0 0 1 13 12 L18 12 A2 2 0 0 1 18 16 Z" fill="#fff"/>
    </g>
    <g data-part="hills">
    <path class="sh" d="M8 31 L18 19 L23 25.4 L29 15.4 L40 30 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 31 L18 19 L23 25.4 L29 15.4 L40 30 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z" fill="#2FC274"/>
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
    <g data-part="cloud">
    <path class="gap" d="M13 16 A2 2 0 0 1 13 12 L18 12 A2 2 0 0 1 18 16 Z"/>
    <path d="M13 16 A2 2 0 0 1 13 12 L18 12 A2 2 0 0 1 18 16 Z"/>
    </g>
    <g data-part="hills">
    <path class="gap" d="M8 31 L18 19 L23 25.4 L29 15.4 L40 30 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
    <path d="M8 31 L18 19 L23 25.4 L29 15.4 L40 30 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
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
    <g data-part="cloud">
    <path class="s ac" d="M13 16 A2 2 0 0 1 13 12 L18 12 A2 2 0 0 1 18 16 Z"/>
    </g>
    <g data-part="hills">
    <path class="s ac" d="M8 31 L18 19 L23 25.4 L29 15.4 L40 30 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 Z"/>
    </g>
    <g data-part="sill">
    <path class="s ac" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 2: "M12.5 14 L18.5 14", 4: "M4.2 43 L43.8 43" },
  parts: { frame: null, scene: null, cloud: null, hills: null, sill: null },
  motion: [
    { verb: "slide", part: "cloud", by: [0, -2], hold: 50, sfx: "wind" },
  ],
};
