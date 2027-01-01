// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pinisi", label: "Pinisi", group: "Indonesia", story: "Two masts and a fair wind", color: "#A9683A", accent: "#FFE3B0",
  body: "wood", size: 6,
  glass: { front: ["sails", "hull"], back: ["masts"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="masts">
    <path class="sh" d="M16.4 4 A1.6 1.6 0 0 1 19.6 4 L19.6 32 A1.6 1.6 0 0 1 16.4 32 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M16.4 4 A1.6 1.6 0 0 1 19.6 4 L19.6 32 A1.6 1.6 0 0 1 16.4 32 Z" fill="#26315C"/>
    <path class="sh" d="M30.4 8 A1.6 1.6 0 0 1 33.6 8 L33.6 32 A1.6 1.6 0 0 1 30.4 32 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M30.4 8 A1.6 1.6 0 0 1 33.6 8 L33.6 32 A1.6 1.6 0 0 1 30.4 32 Z" fill="#26315C"/>
    </g>
    <g data-part="sails">
    <path class="sh" d="M16 7 V29 H5 C6 20 10 12 16 7 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M16 7 V29 H5 C6 20 10 12 16 7 Z" fill="#FFE3B0"/>
    <path class="sh" d="M20 6 C27 12 29 21 28.6 29 H20 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M20 6 C27 12 29 21 28.6 29 H20 Z" fill="#FFE3B0"/>
    <path class="sh" d="M34 11 C39 15 42 22 42 29 H34 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M34 11 C39 15 42 22 42 29 H34 Z" fill="#FFE3B0"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M2.6 32 H45.4 C43 40 38 44.6 32 44.6 H15 C9 44.6 4 40 2.6 32 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M2.6 32 H45.4 C43 40 38 44.6 32 44.6 H15 C9 44.6 4 40 2.6 32 Z" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="masts">
    <path class="gap" d="M16.4 4 A1.6 1.6 0 0 1 19.6 4 L19.6 32 A1.6 1.6 0 0 1 16.4 32 Z"/>
    <path d="M16.4 4 A1.6 1.6 0 0 1 19.6 4 L19.6 32 A1.6 1.6 0 0 1 16.4 32 Z"/>
    <path class="gap" d="M30.4 8 A1.6 1.6 0 0 1 33.6 8 L33.6 32 A1.6 1.6 0 0 1 30.4 32 Z"/>
    <path d="M30.4 8 A1.6 1.6 0 0 1 33.6 8 L33.6 32 A1.6 1.6 0 0 1 30.4 32 Z"/>
    </g>
    <g data-part="sails">
    <path class="gap" d="M16 7 V29 H5 C6 20 10 12 16 7 Z"/>
    <path d="M16 7 V29 H5 C6 20 10 12 16 7 Z"/>
    <path class="gap" d="M20 6 C27 12 29 21 28.6 29 H20 Z"/>
    <path d="M20 6 C27 12 29 21 28.6 29 H20 Z"/>
    <path class="gap" d="M34 11 C39 15 42 22 42 29 H34 Z"/>
    <path d="M34 11 C39 15 42 22 42 29 H34 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M2.6 32 H45.4 C43 40 38 44.6 32 44.6 H15 C9 44.6 4 40 2.6 32 Z"/>
    <path d="M2.6 32 H45.4 C43 40 38 44.6 32 44.6 H15 C9 44.6 4 40 2.6 32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="masts">
    <path class="s ac" d="M16.4 4 A1.6 1.6 0 0 1 19.6 4 L19.6 32 A1.6 1.6 0 0 1 16.4 32 Z"/>
    <path class="s ac" d="M30.4 8 A1.6 1.6 0 0 1 33.6 8 L33.6 32 A1.6 1.6 0 0 1 30.4 32 Z"/>
    </g>
    <g data-part="sails">
    <path class="s ac" d="M16 7 V29 H5 C6 20 10 12 16 7 Z"/>
    <path class="s ac" d="M20 6 C27 12 29 21 28.6 29 H20 Z"/>
    <path class="s ac" d="M34 11 C39 15 42 22 42 29 H34 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M2.6 32 H45.4 C43 40 38 44.6 32 44.6 H15 C9 44.6 4 40 2.6 32 Z"/>
    </g>
    </g>`,
  pen: { 0: "M18 3.9 L18 32.1", 1: "M32 7.9 L32 32.1", 2: [48.2, 6.2], 5: [44.6, 6.9] },
  parts: { all: null, masts: "all", sails: "all", hull: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 5, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
