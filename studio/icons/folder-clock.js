// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-clock", label: "Folder clock", group: "Folders", story: "Folder tips open, hands tick", color: "#FFB431", accent: "#B98CFF",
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
    <path class="sh" d="M27 34.4 A9 9 0 1 0 45 34.4 A9 9 0 1 0 27 34.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27 34.4 A9 9 0 1 0 45 34.4 A9 9 0 1 0 27 34.4 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.1 34.4 A1.1 1.1 0 0 1 34.9 34.4 L34.9 29.72 A1.1 1.1 0 0 1 37.1 29.72 Z" fill="#fff"/>
    <path d="M35.49 35.37 A1.1 1.1 0 0 1 36.51 33.43 L39.93 35.23 A1.1 1.1 0 0 1 38.91 37.17 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M27 34.4 A9 9 0 1 0 45 34.4 A9 9 0 1 0 27 34.4 Z"/>
    <path d="M27 34.4 A9 9 0 1 0 45 34.4 A9 9 0 1 0 27 34.4 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.3 34.4 A1.3 1.3 0 0 1 34.7 34.4 L34.7 29.72 A1.3 1.3 0 0 1 37.3 29.72 Z"/>
    <path class="ko" d="M35.39 35.55 A1.3 1.3 0 0 1 36.61 33.25 L40.03 35.05 A1.3 1.3 0 0 1 38.81 37.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="34.4" r="9"/>
    <g data-part="hands">
    <path d="M36 29.72 V34.4 L39.42 36.2"/>
    </g>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null, hands: "mark" },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "spin", part: "hands", pivot: [36, 34.4], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
