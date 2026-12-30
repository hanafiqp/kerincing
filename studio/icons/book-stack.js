// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-stack", label: "Book stack", group: "School & office", story: "Drops on the pile", color: "#FF5C93", accent: "#4A90FF",
  body: "paper", size: 1.2,
  glass: { front: ["b"], back: ["a", "c"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M9 33 H39 A3 3 0 0 1 42 36 V40.4 A3 3 0 0 1 39 43.4 H9 A3 3 0 0 1 6 40.4 V36 A3 3 0 0 1 9 33 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 33 H39 A3 3 0 0 1 42 36 V40.4 A3 3 0 0 1 39 43.4 H9 A3 3 0 0 1 6 40.4 V36 A3 3 0 0 1 9 33 Z" fill="#4A90FF"/>
    <path d="M13 38.2 L35 38.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M12 21.6 H38 A3 3 0 0 1 41 24.6 V29 A3 3 0 0 1 38 32 H12 A3 3 0 0 1 9 29 V24.6 A3 3 0 0 1 12 21.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 21.6 H38 A3 3 0 0 1 41 24.6 V29 A3 3 0 0 1 38 32 H12 A3 3 0 0 1 9 29 V24.6 A3 3 0 0 1 12 21.6 Z" fill="#FF5C93"/>
    <path d="M16 26.8 L34 26.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M8 10.2 H36 A3 3 0 0 1 39 13.2 V17.6 A3 3 0 0 1 36 20.6 H8 A3 3 0 0 1 5 17.6 V13.2 A3 3 0 0 1 8 10.2 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 10.2 H36 A3 3 0 0 1 39 13.2 V17.6 A3 3 0 0 1 36 20.6 H8 A3 3 0 0 1 5 17.6 V13.2 A3 3 0 0 1 8 10.2 Z" fill="#4A90FF"/>
    <path d="M12 15.4 L32 15.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M9 33 H39 A3 3 0 0 1 42 36 V40.4 A3 3 0 0 1 39 43.4 H9 A3 3 0 0 1 6 40.4 V36 A3 3 0 0 1 9 33 Z"/>
    <path d="M9 33 H39 A3 3 0 0 1 42 36 V40.4 A3 3 0 0 1 39 43.4 H9 A3 3 0 0 1 6 40.4 V36 A3 3 0 0 1 9 33 Z"/>
    <path class="ko" d="M13 38.3 Q13 39.6 14.3 39.6 L33.7 39.6 Q35 39.6 35 38.3 L35 38.1 Q35 36.8 33.7 36.8 L14.3 36.8 Q13 36.8 13 38.1 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M12 21.6 H38 A3 3 0 0 1 41 24.6 V29 A3 3 0 0 1 38 32 H12 A3 3 0 0 1 9 29 V24.6 A3 3 0 0 1 12 21.6 Z"/>
    <path d="M12 21.6 H38 A3 3 0 0 1 41 24.6 V29 A3 3 0 0 1 38 32 H12 A3 3 0 0 1 9 29 V24.6 A3 3 0 0 1 12 21.6 Z"/>
    <path class="ko" d="M16 26.9 Q16 28.2 17.3 28.2 L32.7 28.2 Q34 28.2 34 26.9 L34 26.7 Q34 25.4 32.7 25.4 L17.3 25.4 Q16 25.4 16 26.7 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M8 10.2 H36 A3 3 0 0 1 39 13.2 V17.6 A3 3 0 0 1 36 20.6 H8 A3 3 0 0 1 5 17.6 V13.2 A3 3 0 0 1 8 10.2 Z"/>
    <path d="M8 10.2 H36 A3 3 0 0 1 39 13.2 V17.6 A3 3 0 0 1 36 20.6 H8 A3 3 0 0 1 5 17.6 V13.2 A3 3 0 0 1 8 10.2 Z"/>
    <path class="ko" d="M12 15.5 Q12 16.8 13.3 16.8 L30.7 16.8 Q32 16.8 32 15.5 L32 15.3 Q32 14 30.7 14 L13.3 14 Q12 14 12 15.3 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M9 33 H39 A3 3 0 0 1 42 36 V40.4 A3 3 0 0 1 39 43.4 H9 A3 3 0 0 1 6 40.4 V36 A3 3 0 0 1 9 33 Z"/>
    <path d="M13 38.2 L35 38.2"/>
    </g>
    <g data-part="b">
    <path class="s" d="M12 21.6 H38 A3 3 0 0 1 41 24.6 V29 A3 3 0 0 1 38 32 H12 A3 3 0 0 1 9 29 V24.6 A3 3 0 0 1 12 21.6 Z"/>
    <path d="M16 26.8 L34 26.8"/>
    </g>
    <g data-part="c">
    <path class="s ac" d="M8 10.2 H36 A3 3 0 0 1 39 13.2 V17.6 A3 3 0 0 1 36 20.6 H8 A3 3 0 0 1 5 17.6 V13.2 A3 3 0 0 1 8 10.2 Z"/>
    <path d="M12 15.4 L32 15.4"/>
    </g>`,
  pen: { 0: [45.2, 6.4], 4: [20, 6.2] },
  parts: { a: null, b: null, c: null },
  motion: [
    { verb: "slide", part: "c", by: [0, -4], hold: 50, sfx: "chop" },
    { verb: "slide", part: "b", by: [0, 1], hold: 50, sfx: "none", delay: 90 },
  ],
};
