// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "narwhal", label: "Narwhal", group: "Sea animals", story: "The unicorn of the cold", color: "#4A90FF", accent: "#FFBE2E",
  body: "creature", size: 5,
  glass: { front: ["body"], back: ["horn"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="horn">
    <path class="sh" d="M12 21 L2.6 4 L17 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 21 L2.6 4 L17 17 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 29 C8 20 16 15 25 15 C34 15 39 20 41 26 C42 22 44 20 46 21 C46 26 46 32 42 34 C37 41 28 42.6 21 41 C13 39.6 8 35 8 29 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 29 C8 20 16 15 25 15 C34 15 39 20 41 26 C42 22 44 20 46 21 C46 26 46 32 42 34 C37 41 28 42.6 21 41 C13 39.6 8 35 8 29 Z" fill="#4A90FF"/>
    <path d="M10 33 C18 36 28 34 36 37 C31 41.6 24 42 20 41 C15 40 12 37 10 33 Z" fill="#d7e7ff"/>
    <circle cx="16" cy="26" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="horn">
    <path class="gap" d="M12 21 L2.6 4 L17 17 Z"/>
    <path d="M12 21 L2.6 4 L17 17 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 29 C8 20 16 15 25 15 C34 15 39 20 41 26 C42 22 44 20 46 21 C46 26 46 32 42 34 C37 41 28 42.6 21 41 C13 39.6 8 35 8 29 Z"/>
    <path d="M8 29 C8 20 16 15 25 15 C34 15 39 20 41 26 C42 22 44 20 46 21 C46 26 46 32 42 34 C37 41 28 42.6 21 41 C13 39.6 8 35 8 29 Z"/>
    <path class="ko" d="M10 33 C18 36 28 34 36 37 C31 41.6 24 42 20 41 C15 40 12 37 10 33 Z"/>
    <circle class="ko" cx="16" cy="26" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="horn">
    <path class="s ac" d="M12 21 L2.6 4 L17 17 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 29 C8 20 16 15 25 15 C34 15 39 20 41 26 C42 22 44 20 46 21 C46 26 46 32 42 34 C37 41 28 42.6 21 41 C13 39.6 8 35 8 29 Z"/>
    <path class="s lt" d="M10 33 C18 36 28 34 36 37 C31 41.6 24 42 20 41 C15 40 12 37 10 33 Z"/>
    <circle class="dot" cx="16" cy="26" r="1.7"/>
    </g>
    </g>`,
  pen: { 1: [36.2, 7.4], 2: "M34.71 38.12 L28.48 38.15 Q22.53 38.18 16.65 37.2 L10.78 36.22" },
  parts: { all: null, horn: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, -2], hold: 50, sfx: "water" },
  ],
};
