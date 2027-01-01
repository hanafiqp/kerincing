// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sea-lion", label: "Sea lion", group: "Sea animals", story: "An eared seal that claps for fish", color: "#7C8DB5", accent: "#FF5263",
  body: "creature", size: 3,
  glass: { front: ["ball", "body"], back: [], top: ["flipper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M7 7.4 A5 5 0 1 0 17 7.4 A5 5 0 1 0 7 7.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7 7.4 A5 5 0 1 0 17 7.4 A5 5 0 1 0 7 7.4 Z" fill="#FF5263"/>
    <path d="M9 5 L14 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M12 14 C17 11 24 13 25 19 C26 26 33 28 38 34 C41 32 45 34 45 37 C45 41 40 43 36 42 H14 C9 42 9 38 13 36 L15 30 C13 27 14 24 13 21 C10 21 8 19 9 17 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 14 C17 11 24 13 25 19 C26 26 33 28 38 34 C41 32 45 34 45 37 C45 41 40 43 36 42 H14 C9 42 9 38 13 36 L15 30 C13 27 14 24 13 21 C10 21 8 19 9 17 Z" fill="#7C8DB5"/>
    <circle cx="18" cy="17.6" r="1.8" fill="#fff"/>
    </g>
    <g data-part="flipper">
    <path d="M22 30 L18 37" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M7 7.4 A5 5 0 1 0 17 7.4 A5 5 0 1 0 7 7.4 Z"/>
    <path d="M7 7.4 A5 5 0 1 0 17 7.4 A5 5 0 1 0 7 7.4 Z"/>
    <path class="ko" d="M8.94 5.06 Q8.24 5.76 8.94 6.47 L12.53 10.06 Q13.24 10.76 13.94 10.06 L14.06 9.94 Q14.76 9.24 14.06 8.53 L10.47 4.94 Q9.76 4.24 9.06 4.94 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M12 14 C17 11 24 13 25 19 C26 26 33 28 38 34 C41 32 45 34 45 37 C45 41 40 43 36 42 H14 C9 42 9 38 13 36 L15 30 C13 27 14 24 13 21 C10 21 8 19 9 17 Z"/>
    <path d="M12 14 C17 11 24 13 25 19 C26 26 33 28 38 34 C41 32 45 34 45 37 C45 41 40 43 36 42 H14 C9 42 9 38 13 36 L15 30 C13 27 14 24 13 21 C10 21 8 19 9 17 Z"/>
    <circle class="ko" cx="18" cy="17.6" r="1.8"/>
    </g>
    <g data-part="flipper">
    <path class="ko" d="M21.9 29.94 Q20.69 29.25 19.99 30.47 L17.38 35.03 Q16.69 36.25 17.9 36.94 L18.1 37.06 Q19.31 37.75 20.01 36.53 L22.62 31.97 Q23.31 30.75 22.1 30.06 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s ac" d="M7 7.4 A5 5 0 1 0 17 7.4 A5 5 0 1 0 7 7.4 Z"/>
    <path d="M9 5 L14 10"/>
    </g>
    <g data-part="body">
    <path class="s" d="M12 14 C17 11 24 13 25 19 C26 26 33 28 38 34 C41 32 45 34 45 37 C45 41 40 43 36 42 H14 C9 42 9 38 13 36 L15 30 C13 27 14 24 13 21 C10 21 8 19 9 17 Z"/>
    <circle class="dot" cx="18" cy="17.6" r="1.53"/>
    </g>
    <g data-part="flipper">
    <path d="M22 30 L18 37"/>
    </g>`,
  pen: { 2: [21.2, 7.4] },
  parts: { ball: null, body: null, flipper: null },
  motion: [
    { verb: "slide", part: "ball", by: [0, -4], hold: 50, sfx: "squeak" },
    { verb: "press", part: "body", depth: 1.2, sfx: "none" },
  ],
};
