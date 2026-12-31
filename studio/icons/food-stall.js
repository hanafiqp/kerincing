// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "food-stall", label: "Food stall", group: "Street", story: "Fresh from the pan", color: "#FF5263", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["roof"], back: ["posts", "counter"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M7 14 A2 2 0 0 1 11 14 L11 44 A2 2 0 0 1 7 44 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7 14 A2 2 0 0 1 11 14 L11 44 A2 2 0 0 1 7 44 Z" fill="#C98A3A"/>
    <path class="sh" d="M37 14 A2 2 0 0 1 41 14 L41 44 A2 2 0 0 1 37 44 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M37 14 A2 2 0 0 1 41 14 L41 44 A2 2 0 0 1 37 44 Z" fill="#C98A3A"/>
    </g>
    <g data-part="roof">
    <path class="sh" d="M9 4 H39 L44.6 14 A5 5 0 0 1 35 16 A5.4 5.4 0 0 1 24 16 A5.4 5.4 0 0 1 13 16 A5 5 0 0 1 3.4 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 4 H39 L44.6 14 A5 5 0 0 1 35 16 A5.4 5.4 0 0 1 24 16 A5.4 5.4 0 0 1 13 16 A5 5 0 0 1 3.4 14 Z" fill="#FF5263"/>
    </g>
    <g data-part="counter">
    <path class="sh" d="M6.4 28 H41.6 A2.4 2.4 0 0 1 44 30.4 V38.6 A2.4 2.4 0 0 1 41.6 41 H6.4 A2.4 2.4 0 0 1 4 38.6 V30.4 A2.4 2.4 0 0 1 6.4 28 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.4 28 H41.6 A2.4 2.4 0 0 1 44 30.4 V38.6 A2.4 2.4 0 0 1 41.6 41 H6.4 A2.4 2.4 0 0 1 4 38.6 V30.4 A2.4 2.4 0 0 1 6.4 28 Z" fill="#FFBE2E"/>
    <path d="M11 34.4 L37 34.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M7 14 A2 2 0 0 1 11 14 L11 44 A2 2 0 0 1 7 44 Z"/>
    <path d="M7 14 A2 2 0 0 1 11 14 L11 44 A2 2 0 0 1 7 44 Z"/>
    <path class="gap" d="M37 14 A2 2 0 0 1 41 14 L41 44 A2 2 0 0 1 37 44 Z"/>
    <path d="M37 14 A2 2 0 0 1 41 14 L41 44 A2 2 0 0 1 37 44 Z"/>
    </g>
    <g data-part="roof">
    <path class="gap" d="M9 4 H39 L44.6 14 A5 5 0 0 1 35 16 A5.4 5.4 0 0 1 24 16 A5.4 5.4 0 0 1 13 16 A5 5 0 0 1 3.4 14 Z"/>
    <path d="M9 4 H39 L44.6 14 A5 5 0 0 1 35 16 A5.4 5.4 0 0 1 24 16 A5.4 5.4 0 0 1 13 16 A5 5 0 0 1 3.4 14 Z"/>
    </g>
    <g data-part="counter">
    <path class="gap" d="M6.4 28 H41.6 A2.4 2.4 0 0 1 44 30.4 V38.6 A2.4 2.4 0 0 1 41.6 41 H6.4 A2.4 2.4 0 0 1 4 38.6 V30.4 A2.4 2.4 0 0 1 6.4 28 Z"/>
    <path d="M6.4 28 H41.6 A2.4 2.4 0 0 1 44 30.4 V38.6 A2.4 2.4 0 0 1 41.6 41 H6.4 A2.4 2.4 0 0 1 4 38.6 V30.4 A2.4 2.4 0 0 1 6.4 28 Z"/>
    <path class="ko" d="M11 34.5 Q11 35.8 12.3 35.8 L35.7 35.8 Q37 35.8 37 34.5 L37 34.3 Q37 33 35.7 33 L12.3 33 Q11 33 11 34.3 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M7 14 A2 2 0 0 1 11 14 L11 44 A2 2 0 0 1 7 44 Z"/>
    <path class="s ac" d="M37 14 A2 2 0 0 1 41 14 L41 44 A2 2 0 0 1 37 44 Z"/>
    </g>
    <g data-part="roof">
    <path class="s" d="M9 4 H39 L44.6 14 A5 5 0 0 1 35 16 A5.4 5.4 0 0 1 24 16 A5.4 5.4 0 0 1 13 16 A5 5 0 0 1 3.4 14 Z"/>
    </g>
    <g data-part="counter">
    <path class="s ac" d="M6.4 28 H41.6 A2.4 2.4 0 0 1 44 30.4 V38.6 A2.4 2.4 0 0 1 41.6 41 H6.4 A2.4 2.4 0 0 1 4 38.6 V30.4 A2.4 2.4 0 0 1 6.4 28 Z"/>
    <path d="M11 34.4 L37 34.4"/>
    </g>`,
  pen: { 0: "M9 13.5 L9 44.5", 1: "M39 13.5 L39 44.5", 2: [32, 7.4], 3: [18.2, 7.1] },
  parts: { posts: null, roof: null, counter: null },
  motion: [
    { verb: "press", part: "roof", depth: 2, sfx: "sizzle" },
  ],
};
