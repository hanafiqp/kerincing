// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "angkot", label: "Angkot", group: "Indonesia", story: "One more can fit", color: "#4A90FF", accent: "#26315C",
  body: "metal", size: 4,
  glass: { front: ["van"], back: [], top: ["door", "glass", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="van">
    <path class="sh" d="M8 10 H33 C38 10 41 16 44 24 A3 3 0 0 1 45 26 V34 A3 3 0 0 1 42 37 H6 A3 3 0 0 1 3 34 V15 A5 5 0 0 1 8 10 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 10 H33 C38 10 41 16 44 24 A3 3 0 0 1 45 26 V34 A3 3 0 0 1 42 37 H6 A3 3 0 0 1 3 34 V15 A5 5 0 0 1 8 10 Z" fill="#4A90FF"/>
    </g>
    <g data-part="door">
    <path class="sh" d="M10 15 H21 A2 2 0 0 1 23 17 V28 A2 2 0 0 1 21 30 H10 A2 2 0 0 1 8 28 V17 A2 2 0 0 1 10 15 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M10 15 H21 A2 2 0 0 1 23 17 V28 A2 2 0 0 1 21 30 H10 A2 2 0 0 1 8 28 V17 A2 2 0 0 1 10 15 Z" fill="#26315C"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M27 15 H32 C35 15 36.6 19 38 23 H27 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M27 15 H32 C35 15 36.6 19 38 23 H27 Z" fill="#fff"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7.6 38 A5.4 5.4 0 1 0 18.4 38 A5.4 5.4 0 1 0 7.6 38 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M7.6 38 A5.4 5.4 0 1 0 18.4 38 A5.4 5.4 0 1 0 7.6 38 Z" fill="#26315C"/>
    <path class="sh" d="M29.6 38 A5.4 5.4 0 1 0 40.4 38 A5.4 5.4 0 1 0 29.6 38 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M29.6 38 A5.4 5.4 0 1 0 40.4 38 A5.4 5.4 0 1 0 29.6 38 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="van">
    <path class="gap" d="M8 10 H33 C38 10 41 16 44 24 A3 3 0 0 1 45 26 V34 A3 3 0 0 1 42 37 H6 A3 3 0 0 1 3 34 V15 A5 5 0 0 1 8 10 Z"/>
    <path d="M8 10 H33 C38 10 41 16 44 24 A3 3 0 0 1 45 26 V34 A3 3 0 0 1 42 37 H6 A3 3 0 0 1 3 34 V15 A5 5 0 0 1 8 10 Z"/>
    </g>
    <g data-part="door">
    <path class="gap" d="M10 15 H21 A2 2 0 0 1 23 17 V28 A2 2 0 0 1 21 30 H10 A2 2 0 0 1 8 28 V17 A2 2 0 0 1 10 15 Z"/>
    <path d="M10 15 H21 A2 2 0 0 1 23 17 V28 A2 2 0 0 1 21 30 H10 A2 2 0 0 1 8 28 V17 A2 2 0 0 1 10 15 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M27 15 H32 C35 15 36.6 19 38 23 H27 Z"/>
    <path d="M27 15 H32 C35 15 36.6 19 38 23 H27 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7.6 38 A5.4 5.4 0 1 0 18.4 38 A5.4 5.4 0 1 0 7.6 38 Z"/>
    <path d="M7.6 38 A5.4 5.4 0 1 0 18.4 38 A5.4 5.4 0 1 0 7.6 38 Z"/>
    <path class="gap" d="M29.6 38 A5.4 5.4 0 1 0 40.4 38 A5.4 5.4 0 1 0 29.6 38 Z"/>
    <path d="M29.6 38 A5.4 5.4 0 1 0 40.4 38 A5.4 5.4 0 1 0 29.6 38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="van">
    <path class="s" d="M8 10 H33 C38 10 41 16 44 24 A3 3 0 0 1 45 26 V34 A3 3 0 0 1 42 37 H6 A3 3 0 0 1 3 34 V15 A5 5 0 0 1 8 10 Z"/>
    </g>
    <g data-part="door">
    <path class="s ac" d="M10 15 H21 A2 2 0 0 1 23 17 V28 A2 2 0 0 1 21 30 H10 A2 2 0 0 1 8 28 V17 A2 2 0 0 1 10 15 Z"/>
    </g>
    <g data-part="glass">
    <path class="s ac" d="M27 15 H32 C35 15 36.6 19 38 23 H27 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7.6 38 A5.4 5.4 0 1 0 18.4 38 A5.4 5.4 0 1 0 7.6 38 Z"/>
    <path class="s ac" d="M29.6 38 A5.4 5.4 0 1 0 40.4 38 A5.4 5.4 0 1 0 29.6 38 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { all: null, van: "all", door: "all", glass: "all", wheels: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "engine" },
  ],
};
