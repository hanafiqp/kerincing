// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bandwidth", label: "Bandwidth", group: "Running & uptime", story: "More lanes, more data", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["lanes"], back: ["head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lanes">
    <path class="sh" d="M6 6 H21 A3 3 0 0 1 24 9 V12.4 A3 3 0 0 1 21 15.4 H6 A3 3 0 0 1 3 12.4 V9 A3 3 0 0 1 6 6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 6 H21 A3 3 0 0 1 24 9 V12.4 A3 3 0 0 1 21 15.4 H6 A3 3 0 0 1 3 12.4 V9 A3 3 0 0 1 6 6 Z" fill="#4A90FF"/>
    <path class="sh" d="M6 19.3 H21 A3 3 0 0 1 24 22.3 V25.7 A3 3 0 0 1 21 28.7 H6 A3 3 0 0 1 3 25.7 V22.3 A3 3 0 0 1 6 19.3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 19.3 H21 A3 3 0 0 1 24 22.3 V25.7 A3 3 0 0 1 21 28.7 H6 A3 3 0 0 1 3 25.7 V22.3 A3 3 0 0 1 6 19.3 Z" fill="#4A90FF"/>
    <path class="sh" d="M6 32.6 H21 A3 3 0 0 1 24 35.6 V39 A3 3 0 0 1 21 42 H6 A3 3 0 0 1 3 39 V35.6 A3 3 0 0 1 6 32.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 32.6 H21 A3 3 0 0 1 24 35.6 V39 A3 3 0 0 1 21 42 H6 A3 3 0 0 1 3 39 V35.6 A3 3 0 0 1 6 32.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M28 7.4 Q28 4 30.25 6.55 L43.35 21.45 Q45.6 24 43.35 26.55 L30.25 41.45 Q28 44 28 40.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28 7.4 Q28 4 30.25 6.55 L43.35 21.45 Q45.6 24 43.35 26.55 L30.25 41.45 Q28 44 28 40.6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lanes">
    <path class="gap" d="M6 6 H21 A3 3 0 0 1 24 9 V12.4 A3 3 0 0 1 21 15.4 H6 A3 3 0 0 1 3 12.4 V9 A3 3 0 0 1 6 6 Z"/>
    <path d="M6 6 H21 A3 3 0 0 1 24 9 V12.4 A3 3 0 0 1 21 15.4 H6 A3 3 0 0 1 3 12.4 V9 A3 3 0 0 1 6 6 Z"/>
    <path class="gap" d="M6 19.3 H21 A3 3 0 0 1 24 22.3 V25.7 A3 3 0 0 1 21 28.7 H6 A3 3 0 0 1 3 25.7 V22.3 A3 3 0 0 1 6 19.3 Z"/>
    <path d="M6 19.3 H21 A3 3 0 0 1 24 22.3 V25.7 A3 3 0 0 1 21 28.7 H6 A3 3 0 0 1 3 25.7 V22.3 A3 3 0 0 1 6 19.3 Z"/>
    <path class="gap" d="M6 32.6 H21 A3 3 0 0 1 24 35.6 V39 A3 3 0 0 1 21 42 H6 A3 3 0 0 1 3 39 V35.6 A3 3 0 0 1 6 32.6 Z"/>
    <path d="M6 32.6 H21 A3 3 0 0 1 24 35.6 V39 A3 3 0 0 1 21 42 H6 A3 3 0 0 1 3 39 V35.6 A3 3 0 0 1 6 32.6 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M28 7.4 Q28 4 30.25 6.55 L43.35 21.45 Q45.6 24 43.35 26.55 L30.25 41.45 Q28 44 28 40.6 Z"/>
    <path d="M28 7.4 Q28 4 30.25 6.55 L43.35 21.45 Q45.6 24 43.35 26.55 L30.25 41.45 Q28 44 28 40.6 Z"/>
    </g>`,
  line: `
    <g data-part="lanes">
    <path class="s" d="M6 6 H21 A3 3 0 0 1 24 9 V12.4 A3 3 0 0 1 21 15.4 H6 A3 3 0 0 1 3 12.4 V9 A3 3 0 0 1 6 6 Z"/>
    <path class="s" d="M6 19.3 H21 A3 3 0 0 1 24 22.3 V25.7 A3 3 0 0 1 21 28.7 H6 A3 3 0 0 1 3 25.7 V22.3 A3 3 0 0 1 6 19.3 Z"/>
    <path class="s" d="M6 32.6 H21 A3 3 0 0 1 24 35.6 V39 A3 3 0 0 1 21 42 H6 A3 3 0 0 1 3 39 V35.6 A3 3 0 0 1 6 32.6 Z"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M28 7.4 Q28 4 30.25 6.55 L43.35 21.45 Q45.6 24 43.35 26.55 L30.25 41.45 Q28 44 28 40.6 Z"/>
    </g>`,
  pen: { 3: [15.8, 6.3] },
  parts: { lanes: null, head: null },
  motion: [
    { verb: "slide", part: "lanes", by: [3, 0], hold: 50, sfx: "glide" },
    { verb: "slide", part: "head", by: [3, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
