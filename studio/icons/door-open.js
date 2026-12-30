// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-open", label: "Door open", group: "Home & furniture", story: "Creaks open", color: "#4A90FF", accent: "#9AA9C9",
  body: "wood", size: 3,
  glass: { front: ["leaf", "floor"], back: ["frame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 4 H37 A3 3 0 0 1 40 7 V44 H8 Z" fill="#7682a1" transform="translate(0 1.6)"/>
    <path d="M8 4 H37 A3 3 0 0 1 40 7 V44 H8 Z" fill="#9AA9C9"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M8 5 L25 10 A2 2 0 0 1 26.4 12 V44.6 H8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 5 L25 10 A2 2 0 0 1 26.4 12 V44.6 H8 Z" fill="#4A90FF"/>
    <circle cx="21" cy="28" r="2" fill="#fff"/>
    </g>
    <g data-part="floor">
    <path class="sh" d="M4 45.1 A1.7 1.7 0 0 1 4 41.7 L44 41.7 A1.7 1.7 0 0 1 44 45.1 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 45.1 A1.7 1.7 0 0 1 4 41.7 L44 41.7 A1.7 1.7 0 0 1 44 45.1 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8 4 H37 A3 3 0 0 1 40 7 V44 H8 Z"/>
    <path d="M8 4 H37 A3 3 0 0 1 40 7 V44 H8 Z"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M8 5 L25 10 A2 2 0 0 1 26.4 12 V44.6 H8 Z"/>
    <path d="M8 5 L25 10 A2 2 0 0 1 26.4 12 V44.6 H8 Z"/>
    <circle class="ko" cx="21" cy="28" r="2"/>
    </g>
    <g data-part="floor">
    <path class="gap" d="M4 45.1 A1.7 1.7 0 0 1 4 41.7 L44 41.7 A1.7 1.7 0 0 1 44 45.1 Z"/>
    <path d="M4 45.1 A1.7 1.7 0 0 1 4 41.7 L44 41.7 A1.7 1.7 0 0 1 44 45.1 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M8 4 H37 A3 3 0 0 1 40 7 V44 H8 Z"/>
    </g>
    <g data-part="leaf">
    <path class="s" d="M8 5 L25 10 A2 2 0 0 1 26.4 12 V44.6 H8 Z"/>
    <circle class="dot" cx="21" cy="28" r="1.7"/>
    </g>
    <g data-part="floor">
    <path class="s" d="M4 45.1 A1.7 1.7 0 0 1 4 41.7 L44 41.7 A1.7 1.7 0 0 1 44 45.1 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 1: [21.8, 7.4], 3: "M3.8 43.4 L44.2 43.4" },
  parts: { frame: null, leaf: null, floor: null },
  motion: [
    { verb: "ring", part: "leaf", pivot: [8, 44], amp: 4, cycles: 1, tone: "none", sfx: "squeak" },
  ],
};
