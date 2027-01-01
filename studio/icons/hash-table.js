// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hash-table", label: "Hash table", group: "Data structures", story: "Straight to its drawer", color: "#FF5C93", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["keys", "values"], back: ["wires"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wires">
    <path class="sh" d="M8.8 10.88 A1.9 1.9 0 0 1 11.2 7.92 L29.2 22.52 A1.9 1.9 0 0 1 26.8 25.48 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.8 10.88 A1.9 1.9 0 0 1 11.2 7.92 L29.2 22.52 A1.9 1.9 0 0 1 26.8 25.48 Z" fill="#7C8DB5"/>
    <path class="sh" d="M11.2 25.48 A1.9 1.9 0 0 1 8.8 22.52 L26.8 7.92 A1.9 1.9 0 0 1 29.2 10.88 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11.2 25.48 A1.9 1.9 0 0 1 8.8 22.52 L26.8 7.92 A1.9 1.9 0 0 1 29.2 10.88 Z" fill="#7C8DB5"/>
    <path class="sh" d="M10 40.5 A1.9 1.9 0 0 1 10 36.7 L28 36.7 A1.9 1.9 0 0 1 28 40.5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 40.5 A1.9 1.9 0 0 1 10 36.7 L28 36.7 A1.9 1.9 0 0 1 28 40.5 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="keys">
    <path class="sh" d="M3 9.4 A5.6 5.6 0 1 0 14.2 9.4 A5.6 5.6 0 1 0 3 9.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 9.4 A5.6 5.6 0 1 0 14.2 9.4 A5.6 5.6 0 1 0 3 9.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3 24 A5.6 5.6 0 1 0 14.2 24 A5.6 5.6 0 1 0 3 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 24 A5.6 5.6 0 1 0 14.2 24 A5.6 5.6 0 1 0 3 24 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3 38.6 A5.6 5.6 0 1 0 14.2 38.6 A5.6 5.6 0 1 0 3 38.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 38.6 A5.6 5.6 0 1 0 14.2 38.6 A5.6 5.6 0 1 0 3 38.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="values">
    <path class="sh" d="M28 4 H42 A3 3 0 0 1 45 7 V12 A3 3 0 0 1 42 15 H28 A3 3 0 0 1 25 12 V7 A3 3 0 0 1 28 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M28 4 H42 A3 3 0 0 1 45 7 V12 A3 3 0 0 1 42 15 H28 A3 3 0 0 1 25 12 V7 A3 3 0 0 1 28 4 Z" fill="#FF5C93"/>
    <path class="sh" d="M28 18.5 H42 A3 3 0 0 1 45 21.5 V26.5 A3 3 0 0 1 42 29.5 H28 A3 3 0 0 1 25 26.5 V21.5 A3 3 0 0 1 28 18.5 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M28 18.5 H42 A3 3 0 0 1 45 21.5 V26.5 A3 3 0 0 1 42 29.5 H28 A3 3 0 0 1 25 26.5 V21.5 A3 3 0 0 1 28 18.5 Z" fill="#FF5C93"/>
    <path class="sh" d="M28 33 H42 A3 3 0 0 1 45 36 V41 A3 3 0 0 1 42 44 H28 A3 3 0 0 1 25 41 V36 A3 3 0 0 1 28 33 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M28 33 H42 A3 3 0 0 1 45 36 V41 A3 3 0 0 1 42 44 H28 A3 3 0 0 1 25 41 V36 A3 3 0 0 1 28 33 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wires">
    <path class="gap" d="M8.8 10.88 A1.9 1.9 0 0 1 11.2 7.92 L29.2 22.52 A1.9 1.9 0 0 1 26.8 25.48 Z"/>
    <path d="M8.8 10.88 A1.9 1.9 0 0 1 11.2 7.92 L29.2 22.52 A1.9 1.9 0 0 1 26.8 25.48 Z"/>
    <path class="gap" d="M11.2 25.48 A1.9 1.9 0 0 1 8.8 22.52 L26.8 7.92 A1.9 1.9 0 0 1 29.2 10.88 Z"/>
    <path d="M11.2 25.48 A1.9 1.9 0 0 1 8.8 22.52 L26.8 7.92 A1.9 1.9 0 0 1 29.2 10.88 Z"/>
    <path class="gap" d="M10 40.5 A1.9 1.9 0 0 1 10 36.7 L28 36.7 A1.9 1.9 0 0 1 28 40.5 Z"/>
    <path d="M10 40.5 A1.9 1.9 0 0 1 10 36.7 L28 36.7 A1.9 1.9 0 0 1 28 40.5 Z"/>
    </g>
    <g data-part="keys">
    <path class="gap" d="M3 9.4 A5.6 5.6 0 1 0 14.2 9.4 A5.6 5.6 0 1 0 3 9.4 Z"/>
    <path d="M3 9.4 A5.6 5.6 0 1 0 14.2 9.4 A5.6 5.6 0 1 0 3 9.4 Z"/>
    <path class="gap" d="M3 24 A5.6 5.6 0 1 0 14.2 24 A5.6 5.6 0 1 0 3 24 Z"/>
    <path d="M3 24 A5.6 5.6 0 1 0 14.2 24 A5.6 5.6 0 1 0 3 24 Z"/>
    <path class="gap" d="M3 38.6 A5.6 5.6 0 1 0 14.2 38.6 A5.6 5.6 0 1 0 3 38.6 Z"/>
    <path d="M3 38.6 A5.6 5.6 0 1 0 14.2 38.6 A5.6 5.6 0 1 0 3 38.6 Z"/>
    </g>
    <g data-part="values">
    <path class="gap" d="M28 4 H42 A3 3 0 0 1 45 7 V12 A3 3 0 0 1 42 15 H28 A3 3 0 0 1 25 12 V7 A3 3 0 0 1 28 4 Z"/>
    <path d="M28 4 H42 A3 3 0 0 1 45 7 V12 A3 3 0 0 1 42 15 H28 A3 3 0 0 1 25 12 V7 A3 3 0 0 1 28 4 Z"/>
    <path class="gap" d="M28 18.5 H42 A3 3 0 0 1 45 21.5 V26.5 A3 3 0 0 1 42 29.5 H28 A3 3 0 0 1 25 26.5 V21.5 A3 3 0 0 1 28 18.5 Z"/>
    <path d="M28 18.5 H42 A3 3 0 0 1 45 21.5 V26.5 A3 3 0 0 1 42 29.5 H28 A3 3 0 0 1 25 26.5 V21.5 A3 3 0 0 1 28 18.5 Z"/>
    <path class="gap" d="M28 33 H42 A3 3 0 0 1 45 36 V41 A3 3 0 0 1 42 44 H28 A3 3 0 0 1 25 41 V36 A3 3 0 0 1 28 33 Z"/>
    <path d="M28 33 H42 A3 3 0 0 1 45 36 V41 A3 3 0 0 1 42 44 H28 A3 3 0 0 1 25 41 V36 A3 3 0 0 1 28 33 Z"/>
    </g>`,
  line: `
    <g data-part="wires">
    <path class="s ac" d="M8.8 10.88 A1.9 1.9 0 0 1 11.2 7.92 L29.2 22.52 A1.9 1.9 0 0 1 26.8 25.48 Z"/>
    <path class="s ac" d="M11.2 25.48 A1.9 1.9 0 0 1 8.8 22.52 L26.8 7.92 A1.9 1.9 0 0 1 29.2 10.88 Z"/>
    <path class="s ac" d="M10 40.5 A1.9 1.9 0 0 1 10 36.7 L28 36.7 A1.9 1.9 0 0 1 28 40.5 Z"/>
    </g>
    <g data-part="keys">
    <path class="s ac" d="M3 9.4 A5.6 5.6 0 1 0 14.2 9.4 A5.6 5.6 0 1 0 3 9.4 Z"/>
    <path class="s ac" d="M3 24 A5.6 5.6 0 1 0 14.2 24 A5.6 5.6 0 1 0 3 24 Z"/>
    <path class="s ac" d="M3 38.6 A5.6 5.6 0 1 0 14.2 38.6 A5.6 5.6 0 1 0 3 38.6 Z"/>
    </g>
    <g data-part="values">
    <path class="s" d="M28 4 H42 A3 3 0 0 1 45 7 V12 A3 3 0 0 1 42 15 H28 A3 3 0 0 1 25 12 V7 A3 3 0 0 1 28 4 Z"/>
    <path class="s" d="M28 18.5 H42 A3 3 0 0 1 45 21.5 V26.5 A3 3 0 0 1 42 29.5 H28 A3 3 0 0 1 25 26.5 V21.5 A3 3 0 0 1 28 18.5 Z"/>
    <path class="s" d="M28 33 H42 A3 3 0 0 1 45 36 V41 A3 3 0 0 1 42 44 H28 A3 3 0 0 1 25 41 V36 A3 3 0 0 1 28 33 Z"/>
    </g>`,
  pen: { 0: "M9.69 9.15 L28.31 24.25", 1: "M9.69 24.25 L28.31 9.15", 2: "M9.6 38.6 L28.4 38.6", 6: [6.2, 6.2], 7: [6.2, 6.2] },
  parts: { wires: null, keys: null, values: null },
  motion: [
    { verb: "pop", part: "keys", scale: 1.14, sfx: "hash" },
    { verb: "slide", part: "values", by: [1.6, 0], hold: 50, sfx: "none", delay: 110 },
  ],
};
