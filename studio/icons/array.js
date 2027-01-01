// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "array", label: "Array", group: "Data structures", story: "Index one, please", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["cells"], back: ["pick", "index"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cells">
    <path class="sh" d="M6 12 H12.2 A3.4 3.4 0 0 1 15.6 15.4 V26.6 A3.4 3.4 0 0 1 12.2 30 H6 A3.4 3.4 0 0 1 2.6 26.6 V15.4 A3.4 3.4 0 0 1 6 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 12 H12.2 A3.4 3.4 0 0 1 15.6 15.4 V26.6 A3.4 3.4 0 0 1 12.2 30 H6 A3.4 3.4 0 0 1 2.6 26.6 V15.4 A3.4 3.4 0 0 1 6 12 Z" fill="#4A90FF"/>
    <path class="sh" d="M35.8 12 H42 A3.4 3.4 0 0 1 45.4 15.4 V26.6 A3.4 3.4 0 0 1 42 30 H35.8 A3.4 3.4 0 0 1 32.4 26.6 V15.4 A3.4 3.4 0 0 1 35.8 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M35.8 12 H42 A3.4 3.4 0 0 1 45.4 15.4 V26.6 A3.4 3.4 0 0 1 42 30 H35.8 A3.4 3.4 0 0 1 32.4 26.6 V15.4 A3.4 3.4 0 0 1 35.8 12 Z" fill="#4A90FF"/>
    </g>
    <g data-part="pick">
    <path class="sh" d="M20.9 12 H27.1 A3.4 3.4 0 0 1 30.5 15.4 V26.6 A3.4 3.4 0 0 1 27.1 30 H20.9 A3.4 3.4 0 0 1 17.5 26.6 V15.4 A3.4 3.4 0 0 1 20.9 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.9 12 H27.1 A3.4 3.4 0 0 1 30.5 15.4 V26.6 A3.4 3.4 0 0 1 27.1 30 H20.9 A3.4 3.4 0 0 1 17.5 26.6 V15.4 A3.4 3.4 0 0 1 20.9 12 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="index">
    <path class="sh" d="M7 40 A2 2 0 0 1 7 36 L11 36 A2 2 0 0 1 11 40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M7 40 A2 2 0 0 1 7 36 L11 36 A2 2 0 0 1 11 40 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22 40 A2 2 0 0 1 22 36 L26 36 A2 2 0 0 1 26 40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 40 A2 2 0 0 1 22 36 L26 36 A2 2 0 0 1 26 40 Z" fill="#7C8DB5"/>
    <path class="sh" d="M37 40 A2 2 0 0 1 37 36 L41 36 A2 2 0 0 1 41 40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37 40 A2 2 0 0 1 37 36 L41 36 A2 2 0 0 1 41 40 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cells">
    <path class="gap" d="M6 12 H12.2 A3.4 3.4 0 0 1 15.6 15.4 V26.6 A3.4 3.4 0 0 1 12.2 30 H6 A3.4 3.4 0 0 1 2.6 26.6 V15.4 A3.4 3.4 0 0 1 6 12 Z"/>
    <path d="M6 12 H12.2 A3.4 3.4 0 0 1 15.6 15.4 V26.6 A3.4 3.4 0 0 1 12.2 30 H6 A3.4 3.4 0 0 1 2.6 26.6 V15.4 A3.4 3.4 0 0 1 6 12 Z"/>
    <path class="gap" d="M35.8 12 H42 A3.4 3.4 0 0 1 45.4 15.4 V26.6 A3.4 3.4 0 0 1 42 30 H35.8 A3.4 3.4 0 0 1 32.4 26.6 V15.4 A3.4 3.4 0 0 1 35.8 12 Z"/>
    <path d="M35.8 12 H42 A3.4 3.4 0 0 1 45.4 15.4 V26.6 A3.4 3.4 0 0 1 42 30 H35.8 A3.4 3.4 0 0 1 32.4 26.6 V15.4 A3.4 3.4 0 0 1 35.8 12 Z"/>
    </g>
    <g data-part="pick">
    <path class="gap" d="M20.9 12 H27.1 A3.4 3.4 0 0 1 30.5 15.4 V26.6 A3.4 3.4 0 0 1 27.1 30 H20.9 A3.4 3.4 0 0 1 17.5 26.6 V15.4 A3.4 3.4 0 0 1 20.9 12 Z"/>
    <path d="M20.9 12 H27.1 A3.4 3.4 0 0 1 30.5 15.4 V26.6 A3.4 3.4 0 0 1 27.1 30 H20.9 A3.4 3.4 0 0 1 17.5 26.6 V15.4 A3.4 3.4 0 0 1 20.9 12 Z"/>
    </g>
    <g data-part="index">
    <path class="gap" d="M7 40 A2 2 0 0 1 7 36 L11 36 A2 2 0 0 1 11 40 Z"/>
    <path d="M7 40 A2 2 0 0 1 7 36 L11 36 A2 2 0 0 1 11 40 Z"/>
    <path class="gap" d="M22 40 A2 2 0 0 1 22 36 L26 36 A2 2 0 0 1 26 40 Z"/>
    <path d="M22 40 A2 2 0 0 1 22 36 L26 36 A2 2 0 0 1 26 40 Z"/>
    <path class="gap" d="M37 40 A2 2 0 0 1 37 36 L41 36 A2 2 0 0 1 41 40 Z"/>
    <path d="M37 40 A2 2 0 0 1 37 36 L41 36 A2 2 0 0 1 41 40 Z"/>
    </g>`,
  line: `
    <g data-part="cells">
    <path class="s" d="M6 12 H12.2 A3.4 3.4 0 0 1 15.6 15.4 V26.6 A3.4 3.4 0 0 1 12.2 30 H6 A3.4 3.4 0 0 1 2.6 26.6 V15.4 A3.4 3.4 0 0 1 6 12 Z"/>
    <path class="s" d="M35.8 12 H42 A3.4 3.4 0 0 1 45.4 15.4 V26.6 A3.4 3.4 0 0 1 42 30 H35.8 A3.4 3.4 0 0 1 32.4 26.6 V15.4 A3.4 3.4 0 0 1 35.8 12 Z"/>
    </g>
    <g data-part="pick">
    <path class="s ac" d="M20.9 12 H27.1 A3.4 3.4 0 0 1 30.5 15.4 V26.6 A3.4 3.4 0 0 1 27.1 30 H20.9 A3.4 3.4 0 0 1 17.5 26.6 V15.4 A3.4 3.4 0 0 1 20.9 12 Z"/>
    </g>
    <g data-part="index">
    <path class="s ac" d="M7 40 A2 2 0 0 1 7 36 L11 36 A2 2 0 0 1 11 40 Z"/>
    <path class="s ac" d="M22 40 A2 2 0 0 1 22 36 L26 36 A2 2 0 0 1 26 40 Z"/>
    <path class="s ac" d="M37 40 A2 2 0 0 1 37 36 L41 36 A2 2 0 0 1 41 40 Z"/>
    </g>`,
  pen: { 0: [0.2, 6.2], 1: [13.4, 6.2], 3: "M6.5 38 L11.5 38", 4: "M21.5 38 L26.5 38", 5: "M36.5 38 L41.5 38" },
  parts: { cells: null, pick: null, index: null },
  motion: [
    { verb: "slide", part: "pick", by: [0, -4], hold: 50, sfx: "dots" },
  ],
};
