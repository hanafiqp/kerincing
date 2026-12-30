// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "surgical-tools", label: "Surgical tools", group: "Medicine", story: "Laid out in order", color: "#16B8C4", accent: "#7C8DB5",
  body: "metal", size: 0.2,
  glass: { front: ["tray"], back: ["knife", "tweezers"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tray">
    <path class="sh" d="M7.4 33 H40.6 A4 4 0 0 1 44.6 37 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 V37 A4 4 0 0 1 7.4 33 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7.4 33 H40.6 A4 4 0 0 1 44.6 37 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 V37 A4 4 0 0 1 7.4 33 Z" fill="#16B8C4"/>
    </g>
    <g data-part="knife">
    <path class="sh" d="M10 4 C15 9 15 16 14 20 V31 H8 V7 A2.4 2.4 0 0 1 10 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 4 C15 9 15 16 14 20 V31 H8 V7 A2.4 2.4 0 0 1 10 4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="tweezers">
    <path class="sh" d="M23 4 H28 L31 31 H27.4 L25.4 14 L23.4 31 H20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M23 4 H28 L31 31 H27.4 L25.4 14 L23.4 31 H20 Z" fill="#7C8DB5"/>
    <path class="sh" d="M37.4 4 H39.4 A2 2 0 0 1 41.4 6 V29 A2 2 0 0 1 39.4 31 H37.4 A2 2 0 0 1 35.4 29 V6 A2 2 0 0 1 37.4 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37.4 4 H39.4 A2 2 0 0 1 41.4 6 V29 A2 2 0 0 1 39.4 31 H37.4 A2 2 0 0 1 35.4 29 V6 A2 2 0 0 1 37.4 4 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tray">
    <path class="gap" d="M7.4 33 H40.6 A4 4 0 0 1 44.6 37 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 V37 A4 4 0 0 1 7.4 33 Z"/>
    <path d="M7.4 33 H40.6 A4 4 0 0 1 44.6 37 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 V37 A4 4 0 0 1 7.4 33 Z"/>
    </g>
    <g data-part="knife">
    <path class="gap" d="M10 4 C15 9 15 16 14 20 V31 H8 V7 A2.4 2.4 0 0 1 10 4 Z"/>
    <path d="M10 4 C15 9 15 16 14 20 V31 H8 V7 A2.4 2.4 0 0 1 10 4 Z"/>
    </g>
    <g data-part="tweezers">
    <path class="gap" d="M23 4 H28 L31 31 H27.4 L25.4 14 L23.4 31 H20 Z"/>
    <path d="M23 4 H28 L31 31 H27.4 L25.4 14 L23.4 31 H20 Z"/>
    <path class="gap" d="M37.4 4 H39.4 A2 2 0 0 1 41.4 6 V29 A2 2 0 0 1 39.4 31 H37.4 A2 2 0 0 1 35.4 29 V6 A2 2 0 0 1 37.4 4 Z"/>
    <path d="M37.4 4 H39.4 A2 2 0 0 1 41.4 6 V29 A2 2 0 0 1 39.4 31 H37.4 A2 2 0 0 1 35.4 29 V6 A2 2 0 0 1 37.4 4 Z"/>
    </g>`,
  line: `
    <g data-part="tray">
    <path class="s" d="M7.4 33 H40.6 A4 4 0 0 1 44.6 37 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 V37 A4 4 0 0 1 7.4 33 Z"/>
    </g>
    <g data-part="knife">
    <path class="s ac" d="M10 4 C15 9 15 16 14 20 V31 H8 V7 A2.4 2.4 0 0 1 10 4 Z"/>
    </g>
    <g data-part="tweezers">
    <path class="s ac" d="M23 4 H28 L31 31 H27.4 L25.4 14 L23.4 31 H20 Z"/>
    <path class="s ac" d="M37.4 4 H39.4 A2 2 0 0 1 41.4 6 V29 A2 2 0 0 1 39.4 31 H37.4 A2 2 0 0 1 35.4 29 V6 A2 2 0 0 1 37.4 4 Z"/>
    </g>`,
  pen: { 0: [49.4, 6.8], 2: [6.8, 7] },
  parts: { tray: null, knife: null, tweezers: null },
  motion: [
    { verb: "slide", part: "tweezers", by: [0, -3], hold: 50, sfx: "clink" },
    { verb: "slide", part: "knife", by: [0, -3], hold: 50, sfx: "none", delay: 90 },
  ],
};
