// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-share", label: "Folder share", group: "Folder types", story: "Folder tips open, share spreads", color: "#FFB431", accent: "#3F9BFF",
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
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#3F9BFF"/>
    <path d="M38.9 31.4 Q38.5 30.63 37.73 31.03 L31.92 34.03 Q31.21 34.4 31.92 34.77 L37.73 37.77 Q38.5 38.17 38.9 37.4 L38.9 37.4 Q39.3 36.63 38.53 36.23 L35.7 34.77 Q34.99 34.4 35.7 34.03 L38.53 32.57 Q39.3 32.17 38.9 31.4 Z" fill="#fff"/>
    <path d="M37.35 31.4 A1.55 1.55 0 1 0 40.45 31.4 A1.55 1.55 0 1 0 37.35 31.4 Z" fill="#fff"/>
    <path d="M31.55 34.4 A1.55 1.55 0 1 0 34.65 34.4 A1.55 1.55 0 1 0 31.55 34.4 Z" fill="#fff"/>
    <path d="M37.35 37.4 A1.55 1.55 0 1 0 40.45 37.4 A1.55 1.55 0 1 0 37.35 37.4 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path class="ko" d="M38.9 31.4 Q38.5 30.63 37.73 31.03 L31.92 34.03 Q31.21 34.4 31.92 34.77 L37.73 37.77 Q38.5 38.17 38.9 37.4 L38.9 37.4 Q39.3 36.63 38.53 36.23 L35.7 34.77 Q34.99 34.4 35.7 34.03 L38.53 32.57 Q39.3 32.17 38.9 31.4 Z"/>
    <path class="ko" d="M37.35 31.4 A1.55 1.55 0 1 0 40.45 31.4 A1.55 1.55 0 1 0 37.35 31.4 Z"/>
    <path class="ko" d="M31.55 34.4 A1.55 1.55 0 1 0 34.65 34.4 A1.55 1.55 0 1 0 31.55 34.4 Z"/>
    <path class="ko" d="M37.35 37.4 A1.55 1.55 0 1 0 40.45 37.4 A1.55 1.55 0 1 0 37.35 37.4 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="34.4" r="8.7"/>
    <path d="M38.9 31.4 L33.1 34.4 L38.9 37.4"/>
    <circle class="s lt" cx="38.9" cy="31.4" r="1.4"/>
    <circle class="s lt" cx="33.1" cy="34.4" r="1.4"/>
    <circle class="s lt" cx="38.9" cy="37.4" r="1.4"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
