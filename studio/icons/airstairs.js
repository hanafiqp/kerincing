// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "airstairs", label: "Airstairs", group: "Trips", story: "Up to the plane door", color: "#7C8DB5", accent: "#FF8A3D",
  body: "metal", size: 4,
  glass: { front: ["stairs"], back: ["wheels", "rail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wheels">
    <path class="sh" d="M9 41 A4 4 0 1 0 17 41 A4 4 0 1 0 9 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 41 A4 4 0 1 0 17 41 A4 4 0 1 0 9 41 Z" fill="#FF8A3D"/>
    <path class="sh" d="M31 41 A4 4 0 1 0 39 41 A4 4 0 1 0 31 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31 41 A4 4 0 1 0 39 41 A4 4 0 1 0 31 41 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="stairs">
    <path class="sh" d="M4 36 V30 H12 V23.6 H20 V17 H28 V10.6 H44 V36 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 36 V30 H12 V23.6 H20 V17 H28 V10.6 H44 V36 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="rail">
    <path class="sh" d="M5.13 23.15 Q6.29 24.53 7.67 23.37 L26.2 7.69 Q27.73 6.4 29.73 6.4 L42.2 6.4 Q44 6.4 44 4.6 L44 4.2 Q44 2.4 42.2 2.4 L28.27 2.4 Q26.27 2.4 24.74 3.69 L5.08 20.31 Q3.71 21.47 4.87 22.85 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5.13 23.15 Q6.29 24.53 7.67 23.37 L26.2 7.69 Q27.73 6.4 29.73 6.4 L42.2 6.4 Q44 6.4 44 4.6 L44 4.2 Q44 2.4 42.2 2.4 L28.27 2.4 Q26.27 2.4 24.74 3.69 L5.08 20.31 Q3.71 21.47 4.87 22.85 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wheels">
    <path class="gap" d="M9 41 A4 4 0 1 0 17 41 A4 4 0 1 0 9 41 Z"/>
    <path d="M9 41 A4 4 0 1 0 17 41 A4 4 0 1 0 9 41 Z"/>
    <path class="gap" d="M31 41 A4 4 0 1 0 39 41 A4 4 0 1 0 31 41 Z"/>
    <path d="M31 41 A4 4 0 1 0 39 41 A4 4 0 1 0 31 41 Z"/>
    </g>
    <g data-part="stairs">
    <path class="gap" d="M4 36 V30 H12 V23.6 H20 V17 H28 V10.6 H44 V36 Z"/>
    <path d="M4 36 V30 H12 V23.6 H20 V17 H28 V10.6 H44 V36 Z"/>
    </g>
    <g data-part="rail">
    <path class="gap" d="M5.13 23.15 Q6.29 24.53 7.67 23.37 L26.2 7.69 Q27.73 6.4 29.73 6.4 L42.2 6.4 Q44 6.4 44 4.6 L44 4.2 Q44 2.4 42.2 2.4 L28.27 2.4 Q26.27 2.4 24.74 3.69 L5.08 20.31 Q3.71 21.47 4.87 22.85 Z"/>
    <path d="M5.13 23.15 Q6.29 24.53 7.67 23.37 L26.2 7.69 Q27.73 6.4 29.73 6.4 L42.2 6.4 Q44 6.4 44 4.6 L44 4.2 Q44 2.4 42.2 2.4 L28.27 2.4 Q26.27 2.4 24.74 3.69 L5.08 20.31 Q3.71 21.47 4.87 22.85 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wheels">
    <path class="s ac" d="M9 41 A4 4 0 1 0 17 41 A4 4 0 1 0 9 41 Z"/>
    <path class="s ac" d="M31 41 A4 4 0 1 0 39 41 A4 4 0 1 0 31 41 Z"/>
    </g>
    <g data-part="stairs">
    <path class="s" d="M4 36 V30 H12 V23.6 H20 V17 H28 V10.6 H44 V36 Z"/>
    </g>
    <g data-part="rail">
    <path class="s ac" d="M5.13 23.15 Q6.29 24.53 7.67 23.37 L26.2 7.69 Q27.73 6.4 29.73 6.4 L42.2 6.4 Q44 6.4 44 4.6 L44 4.2 Q44 2.4 42.2 2.4 L28.27 2.4 Q26.27 2.4 24.74 3.69 L5.08 20.31 Q3.71 21.47 4.87 22.85 Z"/>
    </g>
    </g>`,
  pen: { 2: [67.4, 7.4], 3: "M5 23 L24.71 6.34 Q27 4.4 30 4.4 L44 4.4" },
  parts: { all: null, wheels: "all", stairs: "all", rail: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3.4, 0], hold: 50, sfx: "motor" },
  ],
};
