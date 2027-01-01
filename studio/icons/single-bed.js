// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "single-bed", label: "Single bed", group: "Beds & views", story: "Just for one", color: "#4A90FF", accent: "#C98A3A",
  body: "cloth", size: 2,
  glass: { front: ["cover"], back: ["head", "legs"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M14 5 H34 A4 4 0 0 1 38 9 V21 A4 4 0 0 1 34 25 H14 A4 4 0 0 1 10 21 V9 A4 4 0 0 1 14 5 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M14 5 H34 A4 4 0 0 1 38 9 V21 A4 4 0 0 1 34 25 H14 A4 4 0 0 1 10 21 V9 A4 4 0 0 1 14 5 Z" fill="#C98A3A"/>
    <path d="M19 13.6 H29 A3 3 0 0 1 32 16.6 V19.6 A3 3 0 0 1 29 22.6 H19 A3 3 0 0 1 16 19.6 V16.6 A3 3 0 0 1 19 13.6 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M11 26 A4 4 0 0 1 15 22 H33 A4 4 0 0 1 37 26 V39 H11 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11 26 A4 4 0 0 1 15 22 H33 A4 4 0 0 1 37 26 V39 H11 Z" fill="#4A90FF"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M12 40 A2 2 0 0 1 16 40 L16 43.6 A2 2 0 0 1 12 43.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 40 A2 2 0 0 1 16 40 L16 43.6 A2 2 0 0 1 12 43.6 Z" fill="#C98A3A"/>
    <path class="sh" d="M32 40 A2 2 0 0 1 36 40 L36 43.6 A2 2 0 0 1 32 43.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M32 40 A2 2 0 0 1 36 40 L36 43.6 A2 2 0 0 1 32 43.6 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M14 5 H34 A4 4 0 0 1 38 9 V21 A4 4 0 0 1 34 25 H14 A4 4 0 0 1 10 21 V9 A4 4 0 0 1 14 5 Z"/>
    <path d="M14 5 H34 A4 4 0 0 1 38 9 V21 A4 4 0 0 1 34 25 H14 A4 4 0 0 1 10 21 V9 A4 4 0 0 1 14 5 Z"/>
    <path class="ko" d="M19 13.6 H29 A3 3 0 0 1 32 16.6 V19.6 A3 3 0 0 1 29 22.6 H19 A3 3 0 0 1 16 19.6 V16.6 A3 3 0 0 1 19 13.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M11 26 A4 4 0 0 1 15 22 H33 A4 4 0 0 1 37 26 V39 H11 Z"/>
    <path d="M11 26 A4 4 0 0 1 15 22 H33 A4 4 0 0 1 37 26 V39 H11 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M12 40 A2 2 0 0 1 16 40 L16 43.6 A2 2 0 0 1 12 43.6 Z"/>
    <path d="M12 40 A2 2 0 0 1 16 40 L16 43.6 A2 2 0 0 1 12 43.6 Z"/>
    <path class="gap" d="M32 40 A2 2 0 0 1 36 40 L36 43.6 A2 2 0 0 1 32 43.6 Z"/>
    <path d="M32 40 A2 2 0 0 1 36 40 L36 43.6 A2 2 0 0 1 32 43.6 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s ac" d="M14 5 H34 A4 4 0 0 1 38 9 V21 A4 4 0 0 1 34 25 H14 A4 4 0 0 1 10 21 V9 A4 4 0 0 1 14 5 Z"/>
    <path class="s lt" d="M19 13.6 H29 A3 3 0 0 1 32 16.6 V19.6 A3 3 0 0 1 29 22.6 H19 A3 3 0 0 1 16 19.6 V16.6 A3 3 0 0 1 19 13.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M11 26 A4 4 0 0 1 15 22 H33 A4 4 0 0 1 37 26 V39 H11 Z"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M12 40 A2 2 0 0 1 16 40 L16 43.6 A2 2 0 0 1 12 43.6 Z"/>
    <path class="s ac" d="M32 40 A2 2 0 0 1 36 40 L36 43.6 A2 2 0 0 1 32 43.6 Z"/>
    </g>`,
  pen: { 0: [27.2, 6.5], 2: [33.8, 6.2], 3: "M14 39.5 L14 44.1", 4: "M34 39.5 L34 44.1" },
  parts: { head: null, cover: null, legs: null },
  motion: [
    { verb: "slide", part: "cover", by: [0, -2.4], hold: 50, sfx: "rustle" },
  ],
};
