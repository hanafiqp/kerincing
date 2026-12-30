// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garlic", label: "Garlic", group: "Fruits & vegetables", story: "Cloves come apart", color: "#A99BC4", accent: "#FF5C93",
  body: "food", size: 0.1,
  glass: { front: ["left", "right"], back: ["mid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M22 17 C18 20 5 23 5 33 C5 40 11 44 18 43.4 C14.6 34 16.6 24 22 17 Z" fill="#81789e" transform="translate(0 1.6)"/>
    <path d="M22 17 C18 20 5 23 5 33 C5 40 11 44 18 43.4 C14.6 34 16.6 24 22 17 Z" fill="#A99BC4"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M26 17 C30 20 43 23 43 33 C43 40 37 44 30 43.4 C33.4 34 31.4 24 26 17 Z" fill="#81789e" transform="translate(0 1.6)"/>
    <path d="M26 17 C30 20 43 23 43 33 C43 40 37 44 30 43.4 C33.4 34 31.4 24 26 17 Z" fill="#A99BC4"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M21 3.6 H27 C26.4 9 27 13 28 17 C33 26 33 36 28 44.4 H20 C15 36 15 26 20 17 C21 13 21.6 9 21 3.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M21 3.6 H27 C26.4 9 27 13 28 17 C33 26 33 36 28 44.4 H20 C15 36 15 26 20 17 C21 13 21.6 9 21 3.6 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M22 17 C18 20 5 23 5 33 C5 40 11 44 18 43.4 C14.6 34 16.6 24 22 17 Z"/>
    <path d="M22 17 C18 20 5 23 5 33 C5 40 11 44 18 43.4 C14.6 34 16.6 24 22 17 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M26 17 C30 20 43 23 43 33 C43 40 37 44 30 43.4 C33.4 34 31.4 24 26 17 Z"/>
    <path d="M26 17 C30 20 43 23 43 33 C43 40 37 44 30 43.4 C33.4 34 31.4 24 26 17 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M21 3.6 H27 C26.4 9 27 13 28 17 C33 26 33 36 28 44.4 H20 C15 36 15 26 20 17 C21 13 21.6 9 21 3.6 Z"/>
    <path d="M21 3.6 H27 C26.4 9 27 13 28 17 C33 26 33 36 28 44.4 H20 C15 36 15 26 20 17 C21 13 21.6 9 21 3.6 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M22 17 C18 20 5 23 5 33 C5 40 11 44 18 43.4 C14.6 34 16.6 24 22 17 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M26 17 C30 20 43 23 43 33 C43 40 37 44 30 43.4 C33.4 34 31.4 24 26 17 Z"/>
    </g>
    <g data-part="mid">
    <path class="s ac" d="M21 3.6 H27 C26.4 9 27 13 28 17 C33 26 33 36 28 44.4 H20 C15 36 15 26 20 17 C21 13 21.6 9 21 3.6 Z"/>
    </g>`,
  pen: { 0: [9.8, 5.6], 2: [89.6, 6.9] },
  parts: { left: null, right: null, mid: null },
  motion: [
    { verb: "slide", part: "left", by: [-2, 0], hold: 50, sfx: "crunch" },
    { verb: "slide", part: "right", by: [2, 0], hold: 50, sfx: "none" },
  ],
};
