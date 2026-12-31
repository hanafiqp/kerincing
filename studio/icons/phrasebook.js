// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phrasebook", label: "Phrasebook", group: "Trips", story: "How do you say hello?", color: "#FF5C93", accent: "#DCE4F5",
  body: "paper", size: 0.5,
  glass: { front: ["cover"], back: ["pages"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pages">
    <path class="sh" d="M11 36 H39 A2 2 0 0 1 41 38 V42 A2 2 0 0 1 39 44 H11 A2 2 0 0 1 9 42 V38 A2 2 0 0 1 11 36 Z" fill="#a7aec2" transform="translate(0 1.6)"/>
    <path d="M11 36 H39 A2 2 0 0 1 41 38 V42 A2 2 0 0 1 39 44 H11 A2 2 0 0 1 9 42 V38 A2 2 0 0 1 11 36 Z" fill="#DCE4F5"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37 H12.6 C10 37 9 38.6 9 40 L7 41 V9 A5.4 5.4 0 0 1 12 3.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37 H12.6 C10 37 9 38.6 9 40 L7 41 V9 A5.4 5.4 0 0 1 12 3.6 Z" fill="#FF5C93"/>
    <path d="M17 12 H33 A2.6 2.6 0 0 1 35.6 14.6 V23 A2.6 2.6 0 0 1 33 25.6 H24 L18.6 30.4 V25.6 H17 A2.6 2.6 0 0 1 14.4 23 V14.6 A2.6 2.6 0 0 1 17 12 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pages">
    <path class="gap" d="M11 36 H39 A2 2 0 0 1 41 38 V42 A2 2 0 0 1 39 44 H11 A2 2 0 0 1 9 42 V38 A2 2 0 0 1 11 36 Z"/>
    <path d="M11 36 H39 A2 2 0 0 1 41 38 V42 A2 2 0 0 1 39 44 H11 A2 2 0 0 1 9 42 V38 A2 2 0 0 1 11 36 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37 H12.6 C10 37 9 38.6 9 40 L7 41 V9 A5.4 5.4 0 0 1 12 3.6 Z"/>
    <path d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37 H12.6 C10 37 9 38.6 9 40 L7 41 V9 A5.4 5.4 0 0 1 12 3.6 Z"/>
    <path class="ko" d="M17 12 H33 A2.6 2.6 0 0 1 35.6 14.6 V23 A2.6 2.6 0 0 1 33 25.6 H24 L18.6 30.4 V25.6 H17 A2.6 2.6 0 0 1 14.4 23 V14.6 A2.6 2.6 0 0 1 17 12 Z"/>
    </g>`,
  line: `
    <g data-part="pages">
    <path class="s ac" d="M11 36 H39 A2 2 0 0 1 41 38 V42 A2 2 0 0 1 39 44 H11 A2 2 0 0 1 9 42 V38 A2 2 0 0 1 11 36 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37 H12.6 C10 37 9 38.6 9 40 L7 41 V9 A5.4 5.4 0 0 1 12 3.6 Z"/>
    <path class="s lt" d="M17 12 H33 A2.6 2.6 0 0 1 35.6 14.6 V23 A2.6 2.6 0 0 1 33 25.6 H24 L18.6 30.4 V25.6 H17 A2.6 2.6 0 0 1 14.4 23 V14.6 A2.6 2.6 0 0 1 17 12 Z"/>
    </g>`,
  pen: { 1: [32.6, 7.4] },
  parts: { pages: null, cover: null },
  motion: [
    { verb: "slide", part: "cover", by: [0, -3], hold: 50, sfx: "typing" },
  ],
};
