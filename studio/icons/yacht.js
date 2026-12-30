// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "yacht", label: "Yacht", group: "Boats", story: "Leans with the wind", color: "#4A90FF", accent: "#FF8A3D",
  body: "cloth", size: 3,
  glass: { front: ["hull"], back: ["sails", "jib"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sails">
    <path class="sh" d="M22 3.6 V28 H6 C13 22 19 13 22 3.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22 3.6 V28 H6 C13 22 19 13 22 3.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="jib">
    <path class="sh" d="M26 9 C33 14 38 21 40 28 H26 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 9 C33 14 38 21 40 28 H26 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M4 31 H44 C42 39 37 44 30 44 H17 C10 44 6 39 4 31 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 31 H44 C42 39 37 44 30 44 H17 C10 44 6 39 4 31 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sails">
    <path class="gap" d="M22 3.6 V28 H6 C13 22 19 13 22 3.6 Z"/>
    <path d="M22 3.6 V28 H6 C13 22 19 13 22 3.6 Z"/>
    </g>
    <g data-part="jib">
    <path class="gap" d="M26 9 C33 14 38 21 40 28 H26 Z"/>
    <path d="M26 9 C33 14 38 21 40 28 H26 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M4 31 H44 C42 39 37 44 30 44 H17 C10 44 6 39 4 31 Z"/>
    <path d="M4 31 H44 C42 39 37 44 30 44 H17 C10 44 6 39 4 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sails">
    <path class="s ac" d="M22 3.6 V28 H6 C13 22 19 13 22 3.6 Z"/>
    </g>
    <g data-part="jib">
    <path class="s ac" d="M26 9 C33 14 38 21 40 28 H26 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M4 31 H44 C42 39 37 44 30 44 H17 C10 44 6 39 4 31 Z"/>
    </g>
    </g>`,
  pen: { 0: [55.4, 5.6], 2: [41.6, 6.7] },
  parts: { all: null, sails: "all", jib: "all", hull: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
