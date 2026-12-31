// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "muffin", label: "Muffin", group: "Snacks & sweets", story: "Top is the best part", color: "#A9683A", accent: "#4A90FF",
  body: "food", size: 0.3,
  glass: { front: ["top"], back: ["cup"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cup">
    <path class="sh" d="M9 25 H39 L35 42 A3 3 0 0 1 32 44.4 H16 A3 3 0 0 1 13 42 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 25 H39 L35 42 A3 3 0 0 1 32 44.4 H16 A3 3 0 0 1 13 42 Z" fill="#4A90FF"/>
    <path d="M19 31 L20 39 M29 31 L28 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M10 27 C3 26 3 17 10 15.6 C11 7 19 3 24 3 C29 3 37 7 38 15.6 C45 17 45 26 38 27 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M10 27 C3 26 3 17 10 15.6 C11 7 19 3 24 3 C29 3 37 7 38 15.6 C45 17 45 26 38 27 Z" fill="#A9683A"/>
    <circle cx="17" cy="15" r="2.2" fill="#FFE3B0"/>
    <circle cx="27" cy="11" r="2.2" fill="#FFE3B0"/>
    <circle cx="31" cy="20" r="2.2" fill="#FFE3B0"/>
    <circle cx="21" cy="21.6" r="2.2" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cup">
    <path class="gap" d="M9 25 H39 L35 42 A3 3 0 0 1 32 44.4 H16 A3 3 0 0 1 13 42 Z"/>
    <path d="M9 25 H39 L35 42 A3 3 0 0 1 32 44.4 H16 A3 3 0 0 1 13 42 Z"/>
    <path class="ko" d="M18.88 31.01 Q17.39 31.2 17.58 32.69 L18.21 37.71 Q18.39 39.2 19.88 39.01 L20.12 38.99 Q21.61 38.8 21.42 37.31 L20.79 32.29 Q20.61 30.8 19.12 30.99 Z"/>
    <path class="ko" d="M28.88 30.99 Q27.39 30.8 27.21 32.29 L26.58 37.31 Q26.39 38.8 27.88 38.99 L28.12 39.01 Q29.61 39.2 29.79 37.71 L30.42 32.69 Q30.61 31.2 29.12 31.01 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M10 27 C3 26 3 17 10 15.6 C11 7 19 3 24 3 C29 3 37 7 38 15.6 C45 17 45 26 38 27 Z"/>
    <path d="M10 27 C3 26 3 17 10 15.6 C11 7 19 3 24 3 C29 3 37 7 38 15.6 C45 17 45 26 38 27 Z"/>
    <circle class="ko" cx="17" cy="15" r="2.2"/>
    <circle class="ko" cx="27" cy="11" r="2.2"/>
    <circle class="ko" cx="31" cy="20" r="2.2"/>
    <circle class="ko" cx="21" cy="21.6" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cup">
    <path class="s ac" d="M9 25 H39 L35 42 A3 3 0 0 1 32 44.4 H16 A3 3 0 0 1 13 42 Z"/>
    <path d="M19 31 L20 39 M29 31 L28 39"/>
    </g>
    <g data-part="top">
    <path class="s" d="M10 27 C3 26 3 17 10 15.6 C11 7 19 3 24 3 C29 3 37 7 38 15.6 C45 17 45 26 38 27 Z"/>
    <circle class="dot" cx="17" cy="15" r="1.87"/>
    <circle class="dot" cx="27" cy="11" r="1.87"/>
    <circle class="dot" cx="31" cy="20" r="1.87"/>
    <circle class="dot" cx="21" cy="21.6" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 6.5], 2: [48.8, 7.1] },
  parts: { all: null, cup: "all", top: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
