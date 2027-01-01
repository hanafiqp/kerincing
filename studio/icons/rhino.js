// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rhino", label: "Rhino", group: "Wild animals", story: "Charge first, think later", color: "#8E9BB3", accent: "#6B7894",
  body: "creature", size: 5,
  glass: { front: ["head"], back: ["ears"], top: ["horn"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M7 5 C12 5 15 9 15 14 L9 16 C6 13 5 8 7 5 Z" fill="#535e7a" transform="translate(0 1.6)"/>
    <path d="M7 5 C12 5 15 9 15 14 L9 16 C6 13 5 8 7 5 Z" fill="#6B7894"/>
    <path class="sh" d="M41 5 C36 5 33 9 33 14 L39 16 C42 13 43 8 41 5 Z" fill="#535e7a" transform="translate(0 1.6)"/>
    <path d="M41 5 C36 5 33 9 33 14 L39 16 C42 13 43 8 41 5 Z" fill="#6B7894"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 9 C33 9 38 14 38 21 C38 26 36 28 36 34 C36 41 31 44.6 24 44.6 C17 44.6 12 41 12 34 C12 28 10 26 10 21 C10 14 15 9 24 9 Z" fill="#6d7891" transform="translate(0 1.6)"/>
    <path d="M24 9 C33 9 38 14 38 21 C38 26 36 28 36 34 C36 41 31 44.6 24 44.6 C17 44.6 12 41 12 34 C12 28 10 26 10 21 C10 14 15 9 24 9 Z" fill="#8E9BB3"/>
    <circle cx="15" cy="22" r="2" fill="#26315C"/>
    <circle cx="33" cy="22" r="2" fill="#26315C"/>
    <circle cx="19" cy="40" r="1.6" fill="#26315C"/>
    <circle cx="29" cy="40" r="1.6" fill="#26315C"/>
    </g>
    <g data-part="horn">
    <path class="sh" d="M19.4 35 C20 27 22 18 24.4 14 C26 20 28 28 28.6 35 C26 37 22 37 19.4 35 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M19.4 35 C20 27 22 18 24.4 14 C26 20 28 28 28.6 35 C26 37 22 37 19.4 35 Z" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M7 5 C12 5 15 9 15 14 L9 16 C6 13 5 8 7 5 Z"/>
    <path d="M7 5 C12 5 15 9 15 14 L9 16 C6 13 5 8 7 5 Z"/>
    <path class="gap" d="M41 5 C36 5 33 9 33 14 L39 16 C42 13 43 8 41 5 Z"/>
    <path d="M41 5 C36 5 33 9 33 14 L39 16 C42 13 43 8 41 5 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 9 C33 9 38 14 38 21 C38 26 36 28 36 34 C36 41 31 44.6 24 44.6 C17 44.6 12 41 12 34 C12 28 10 26 10 21 C10 14 15 9 24 9 Z"/>
    <path d="M24 9 C33 9 38 14 38 21 C38 26 36 28 36 34 C36 41 31 44.6 24 44.6 C17 44.6 12 41 12 34 C12 28 10 26 10 21 C10 14 15 9 24 9 Z"/>
    <circle class="ko" cx="15" cy="22" r="2"/>
    <circle class="ko" cx="33" cy="22" r="2"/>
    <circle class="ko" cx="19" cy="40" r="1.6"/>
    <circle class="ko" cx="29" cy="40" r="1.6"/>
    </g>
    <g data-part="horn">
    <path class="gap" d="M19.4 35 C20 27 22 18 24.4 14 C26 20 28 28 28.6 35 C26 37 22 37 19.4 35 Z"/>
    <path d="M19.4 35 C20 27 22 18 24.4 14 C26 20 28 28 28.6 35 C26 37 22 37 19.4 35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M7 5 C12 5 15 9 15 14 L9 16 C6 13 5 8 7 5 Z"/>
    <path class="s ac" d="M41 5 C36 5 33 9 33 14 L39 16 C42 13 43 8 41 5 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 9 C33 9 38 14 38 21 C38 26 36 28 36 34 C36 41 31 44.6 24 44.6 C17 44.6 12 41 12 34 C12 28 10 26 10 21 C10 14 15 9 24 9 Z"/>
    <circle class="dot" cx="15" cy="22" r="1.7"/>
    <circle class="dot" cx="33" cy="22" r="1.7"/>
    <circle class="dot" cx="19" cy="40" r="1.36"/>
    <circle class="dot" cx="29" cy="40" r="1.36"/>
    </g>
    <g data-part="horn">
    <path class="s ac" d="M19.4 35 C20 27 22 18 24.4 14 C26 20 28 28 28.6 35 C26 37 22 37 19.4 35 Z"/>
    </g>
    </g>`,
  pen: { 0: "M6.62 8.6 L8.23 9.4 Q9.85 10.19 10.56 11.83 L11.55 14.09", 1: "M41.38 8.6 L39.77 9.4 Q38.15 10.19 37.44 11.83 L36.45 14.09", 2: [0.2, 7.2] },
  parts: { all: null, ears: "all", head: "all", horn: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "boot" },
  ],
};
