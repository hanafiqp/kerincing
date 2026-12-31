// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-music", label: "Folder music", group: "Folder types", story: "Folder tips open, note dances", color: "#FFB431", accent: "#FF5C93",
  body: "paper", size: 1.2,
  glass: { front: ["mark"], back: ["back", "front"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#c18a31" transform="translate(0 0)"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#FFB431"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#FFB431"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M33 38.8 V29.4 L42.6 28 V37.4 H40 V31.8 L35.4 32.6 V38.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M33 38.8 V29.4 L42.6 28 V37.4 H40 V31.8 L35.4 32.6 V38.8 Z" fill="#FF5C93"/>
    <path class="sh" d="M29.4 38.8 A2.6 2.6 0 1 0 34.6 38.8 A2.6 2.6 0 1 0 29.4 38.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M29.4 38.8 A2.6 2.6 0 1 0 34.6 38.8 A2.6 2.6 0 1 0 29.4 38.8 Z" fill="#FF5C93"/>
    <path class="sh" d="M37.4 37.4 A2.6 2.6 0 1 0 42.6 37.4 A2.6 2.6 0 1 0 37.4 37.4 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M37.4 37.4 A2.6 2.6 0 1 0 42.6 37.4 A2.6 2.6 0 1 0 37.4 37.4 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M33 38.8 V29.4 L42.6 28 V37.4 H40 V31.8 L35.4 32.6 V38.8 Z"/>
    <path class="gap" d="M29.4 38.8 A2.6 2.6 0 1 0 34.6 38.8 A2.6 2.6 0 1 0 29.4 38.8 Z"/>
    <path class="gap" d="M37.4 37.4 A2.6 2.6 0 1 0 42.6 37.4 A2.6 2.6 0 1 0 37.4 37.4 Z"/>
    <path d="M33 38.8 V29.4 L42.6 28 V37.4 H40 V31.8 L35.4 32.6 V38.8 Z"/>
    <path d="M29.4 38.8 A2.6 2.6 0 1 0 34.6 38.8 A2.6 2.6 0 1 0 29.4 38.8 Z"/>
    <path d="M37.4 37.4 A2.6 2.6 0 1 0 42.6 37.4 A2.6 2.6 0 1 0 37.4 37.4 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <path d="M34.2 38.8 V30.4 L42.2 29 V37.4"/>
    <path class="s ac" d="M29.4 38.8 A2.6 2.6 0 1 0 34.6 38.8 A2.6 2.6 0 1 0 29.4 38.8 Z"/>
    <path class="s ac" d="M37.4 37.4 A2.6 2.6 0 1 0 42.6 37.4 A2.6 2.6 0 1 0 37.4 37.4 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "ring", part: "mark", pivot: [36, 40.4], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
