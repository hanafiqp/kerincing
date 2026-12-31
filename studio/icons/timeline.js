// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "timeline", label: "Timeline", group: "Plans & scans", story: "Then, now, later", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.6,
  glass: { front: ["dots"], back: ["line", "notes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="line">
    <path class="sh" d="M5 26.2 A2.2 2.2 0 0 1 5 21.8 L43 21.8 A2.2 2.2 0 0 1 43 26.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 26.2 A2.2 2.2 0 0 1 5 21.8 L43 21.8 A2.2 2.2 0 0 1 43 26.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="dots">
    <path class="sh" d="M3.6 24 A5.4 5.4 0 1 0 14.4 24 A5.4 5.4 0 1 0 3.6 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A5.4 5.4 0 1 0 14.4 24 A5.4 5.4 0 1 0 3.6 24 Z" fill="#4A90FF"/>
    <path class="sh" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#4A90FF"/>
    <path class="sh" d="M33.6 24 A5.4 5.4 0 1 0 44.4 24 A5.4 5.4 0 1 0 33.6 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33.6 24 A5.4 5.4 0 1 0 44.4 24 A5.4 5.4 0 1 0 33.6 24 Z" fill="#4A90FF"/>
    </g>
    <g data-part="notes">
    <path class="sh" d="M5.6 6 H14.4 A2.6 2.6 0 0 1 17 8.6 V12.4 A2.6 2.6 0 0 1 14.4 15 H5.6 A2.6 2.6 0 0 1 3 12.4 V8.6 A2.6 2.6 0 0 1 5.6 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5.6 6 H14.4 A2.6 2.6 0 0 1 17 8.6 V12.4 A2.6 2.6 0 0 1 14.4 15 H5.6 A2.6 2.6 0 0 1 3 12.4 V8.6 A2.6 2.6 0 0 1 5.6 6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M19.6 33 H28.4 A2.6 2.6 0 0 1 31 35.6 V39.4 A2.6 2.6 0 0 1 28.4 42 H19.6 A2.6 2.6 0 0 1 17 39.4 V35.6 A2.6 2.6 0 0 1 19.6 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.6 33 H28.4 A2.6 2.6 0 0 1 31 35.6 V39.4 A2.6 2.6 0 0 1 28.4 42 H19.6 A2.6 2.6 0 0 1 17 39.4 V35.6 A2.6 2.6 0 0 1 19.6 33 Z" fill="#FF8A3D"/>
    <path class="sh" d="M33.6 6 H42.4 A2.6 2.6 0 0 1 45 8.6 V12.4 A2.6 2.6 0 0 1 42.4 15 H33.6 A2.6 2.6 0 0 1 31 12.4 V8.6 A2.6 2.6 0 0 1 33.6 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33.6 6 H42.4 A2.6 2.6 0 0 1 45 8.6 V12.4 A2.6 2.6 0 0 1 42.4 15 H33.6 A2.6 2.6 0 0 1 31 12.4 V8.6 A2.6 2.6 0 0 1 33.6 6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="line">
    <path class="gap" d="M5 26.2 A2.2 2.2 0 0 1 5 21.8 L43 21.8 A2.2 2.2 0 0 1 43 26.2 Z"/>
    <path d="M5 26.2 A2.2 2.2 0 0 1 5 21.8 L43 21.8 A2.2 2.2 0 0 1 43 26.2 Z"/>
    </g>
    <g data-part="dots">
    <path class="gap" d="M3.6 24 A5.4 5.4 0 1 0 14.4 24 A5.4 5.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A5.4 5.4 0 1 0 14.4 24 A5.4 5.4 0 1 0 3.6 24 Z"/>
    <path class="gap" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    <path class="gap" d="M33.6 24 A5.4 5.4 0 1 0 44.4 24 A5.4 5.4 0 1 0 33.6 24 Z"/>
    <path d="M33.6 24 A5.4 5.4 0 1 0 44.4 24 A5.4 5.4 0 1 0 33.6 24 Z"/>
    </g>
    <g data-part="notes">
    <path class="gap" d="M5.6 6 H14.4 A2.6 2.6 0 0 1 17 8.6 V12.4 A2.6 2.6 0 0 1 14.4 15 H5.6 A2.6 2.6 0 0 1 3 12.4 V8.6 A2.6 2.6 0 0 1 5.6 6 Z"/>
    <path d="M5.6 6 H14.4 A2.6 2.6 0 0 1 17 8.6 V12.4 A2.6 2.6 0 0 1 14.4 15 H5.6 A2.6 2.6 0 0 1 3 12.4 V8.6 A2.6 2.6 0 0 1 5.6 6 Z"/>
    <path class="gap" d="M19.6 33 H28.4 A2.6 2.6 0 0 1 31 35.6 V39.4 A2.6 2.6 0 0 1 28.4 42 H19.6 A2.6 2.6 0 0 1 17 39.4 V35.6 A2.6 2.6 0 0 1 19.6 33 Z"/>
    <path d="M19.6 33 H28.4 A2.6 2.6 0 0 1 31 35.6 V39.4 A2.6 2.6 0 0 1 28.4 42 H19.6 A2.6 2.6 0 0 1 17 39.4 V35.6 A2.6 2.6 0 0 1 19.6 33 Z"/>
    <path class="gap" d="M33.6 6 H42.4 A2.6 2.6 0 0 1 45 8.6 V12.4 A2.6 2.6 0 0 1 42.4 15 H33.6 A2.6 2.6 0 0 1 31 12.4 V8.6 A2.6 2.6 0 0 1 33.6 6 Z"/>
    <path d="M33.6 6 H42.4 A2.6 2.6 0 0 1 45 8.6 V12.4 A2.6 2.6 0 0 1 42.4 15 H33.6 A2.6 2.6 0 0 1 31 12.4 V8.6 A2.6 2.6 0 0 1 33.6 6 Z"/>
    </g>`,
  line: `
    <g data-part="line">
    <path class="s ac" d="M5 26.2 A2.2 2.2 0 0 1 5 21.8 L43 21.8 A2.2 2.2 0 0 1 43 26.2 Z"/>
    </g>
    <g data-part="dots">
    <path class="s" d="M3.6 24 A5.4 5.4 0 1 0 14.4 24 A5.4 5.4 0 1 0 3.6 24 Z"/>
    <path class="s" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    <path class="s" d="M33.6 24 A5.4 5.4 0 1 0 44.4 24 A5.4 5.4 0 1 0 33.6 24 Z"/>
    </g>
    <g data-part="notes">
    <path class="s ac" d="M5.6 6 H14.4 A2.6 2.6 0 0 1 17 8.6 V12.4 A2.6 2.6 0 0 1 14.4 15 H5.6 A2.6 2.6 0 0 1 3 12.4 V8.6 A2.6 2.6 0 0 1 5.6 6 Z"/>
    <path class="s ac" d="M19.6 33 H28.4 A2.6 2.6 0 0 1 31 35.6 V39.4 A2.6 2.6 0 0 1 28.4 42 H19.6 A2.6 2.6 0 0 1 17 39.4 V35.6 A2.6 2.6 0 0 1 19.6 33 Z"/>
    <path class="s ac" d="M33.6 6 H42.4 A2.6 2.6 0 0 1 45 8.6 V12.4 A2.6 2.6 0 0 1 42.4 15 H33.6 A2.6 2.6 0 0 1 31 12.4 V8.6 A2.6 2.6 0 0 1 33.6 6 Z"/>
    </g>`,
  pen: { 0: "M4.3 24 L43.7 24", 4: [1.4, 6.2], 5: [1.4, 6.2] },
  parts: { line: null, dots: null, notes: null },
  motion: [
    { verb: "press", part: "dots", depth: 2, sfx: "dots" },
    { verb: "pop", part: "notes", scale: 1.1, sfx: "none" },
  ],
};
