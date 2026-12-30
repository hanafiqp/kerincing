// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "repository", label: "Repository", group: "Developer", story: "Filed and versioned", color: "#4A90FF", accent: "#FF5263",
  body: "paper", size: 0.6,
  glass: { front: ["book"], back: ["ribbon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ribbon">
    <path class="sh" d="M15 33 H26 V46 L20.5 42 L15 46 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 33 H26 V46 L20.5 42 L15 46 Z" fill="#FF5263"/>
    </g>
    <g data-part="book">
    <path class="sh" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37.4 A3 3 0 0 1 38 40.4 H12 A5 5 0 0 1 7 35.4 V8.6 A5 5 0 0 1 12 3.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37.4 A3 3 0 0 1 38 40.4 H12 A5 5 0 0 1 7 35.4 V8.6 A5 5 0 0 1 12 3.6 Z" fill="#4A90FF"/>
    <path d="M13 11 L13 24 M8.4 32 L40 32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ribbon">
    <path class="gap" d="M15 33 H26 V46 L20.5 42 L15 46 Z"/>
    <path d="M15 33 H26 V46 L20.5 42 L15 46 Z"/>
    </g>
    <g data-part="book">
    <path class="gap" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37.4 A3 3 0 0 1 38 40.4 H12 A5 5 0 0 1 7 35.4 V8.6 A5 5 0 0 1 12 3.6 Z"/>
    <path d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37.4 A3 3 0 0 1 38 40.4 H12 A5 5 0 0 1 7 35.4 V8.6 A5 5 0 0 1 12 3.6 Z"/>
    <path class="ko" d="M12.88 11 Q11.38 11 11.38 12.5 L11.38 22.5 Q11.38 24 12.88 24 L13.12 24 Q14.62 24 14.62 22.5 L14.62 12.5 Q14.62 11 13.12 11 Z"/>
    <path class="ko" d="M8.4 32.12 Q8.4 33.62 9.9 33.62 L38.5 33.62 Q40 33.62 40 32.12 L40 31.88 Q40 30.38 38.5 30.38 L9.9 30.38 Q8.4 30.38 8.4 31.88 Z"/>
    </g>`,
  line: `
    <g data-part="ribbon">
    <path class="s ac" d="M15 33 H26 V46 L20.5 42 L15 46 Z"/>
    </g>
    <g data-part="book">
    <path class="s" d="M12 3.6 H38 A3 3 0 0 1 41 6.6 V37.4 A3 3 0 0 1 38 40.4 H12 A5 5 0 0 1 7 35.4 V8.6 A5 5 0 0 1 12 3.6 Z"/>
    <path d="M13 11 L13 24 M8.4 32 L40 32"/>
    </g>`,
  pen: { 1: [32.6, 7.4] },
  parts: { ribbon: null, book: null },
  motion: [
    { verb: "slide", part: "book", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
