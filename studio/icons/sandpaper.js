// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sandpaper", label: "Sandpaper", group: "More tools", story: "Scratches it smooth", color: "#C98A3A", accent: "#FF8A3D",
  body: "paper", size: 0.2,
  glass: { front: ["paper"], back: ["block"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="block">
    <path class="sh" d="M10 6 H38 A4 4 0 0 1 42 10 V17 A4 4 0 0 1 38 21 H10 A4 4 0 0 1 6 17 V10 A4 4 0 0 1 10 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V17 A4 4 0 0 1 38 21 H10 A4 4 0 0 1 6 17 V10 A4 4 0 0 1 10 6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="paper">
    <path class="sh" d="M4 21 H44 V33 C44 40 36 42 34 36 C30 34 16 34 14 36 C12 42 4 40 4 33 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M4 21 H44 V33 C44 40 36 42 34 36 C30 34 16 34 14 36 C12 42 4 40 4 33 Z" fill="#C98A3A"/>
    <circle cx="11" cy="27" r="1.6" fill="#996b37"/>
    <circle cx="19" cy="28" r="1.6" fill="#996b37"/>
    <circle cx="28" cy="27" r="1.6" fill="#996b37"/>
    <circle cx="37" cy="28" r="1.6" fill="#996b37"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="block">
    <path class="gap" d="M10 6 H38 A4 4 0 0 1 42 10 V17 A4 4 0 0 1 38 21 H10 A4 4 0 0 1 6 17 V10 A4 4 0 0 1 10 6 Z"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V17 A4 4 0 0 1 38 21 H10 A4 4 0 0 1 6 17 V10 A4 4 0 0 1 10 6 Z"/>
    </g>
    <g data-part="paper">
    <path class="gap" d="M4 21 H44 V33 C44 40 36 42 34 36 C30 34 16 34 14 36 C12 42 4 40 4 33 Z"/>
    <path d="M4 21 H44 V33 C44 40 36 42 34 36 C30 34 16 34 14 36 C12 42 4 40 4 33 Z"/>
    <circle class="ko" cx="11" cy="27" r="1.6"/>
    <circle class="ko" cx="19" cy="28" r="1.6"/>
    <circle class="ko" cx="28" cy="27" r="1.6"/>
    <circle class="ko" cx="37" cy="28" r="1.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="block">
    <path class="s ac" d="M10 6 H38 A4 4 0 0 1 42 10 V17 A4 4 0 0 1 38 21 H10 A4 4 0 0 1 6 17 V10 A4 4 0 0 1 10 6 Z"/>
    </g>
    <g data-part="paper">
    <path class="s" d="M4 21 H44 V33 C44 40 36 42 34 36 C30 34 16 34 14 36 C12 42 4 40 4 33 Z"/>
    <circle class="dot" cx="11" cy="27" r="1.36"/>
    <circle class="dot" cx="19" cy="28" r="1.36"/>
    <circle class="dot" cx="28" cy="27" r="1.36"/>
    <circle class="dot" cx="37" cy="28" r="1.36"/>
    </g>
    </g>`,
  parts: { all: null, block: "all", paper: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 50, sfx: "rasp" },
  ],
};
