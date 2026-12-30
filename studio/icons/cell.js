// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cell", label: "Cell", group: "Science", story: "Nucleus drifts", color: "#FF9A5C", accent: "#8B5CF6",
  body: "creature", size: 0.3,
  glass: { front: ["wall"], back: ["nucleus"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wall">
    <path class="sh" d="M25 3.6 C34 2.6 43.6 9 44 19 C44.4 28 41 33 36.6 39 C31 46 19 46.6 11.6 40.6 C4 34 2.4 25.6 5 16.4 C7.4 8.4 16 4.6 25 3.6 Z" fill="#c17751" transform="translate(0 1.6)"/>
    <path d="M25 3.6 C34 2.6 43.6 9 44 19 C44.4 28 41 33 36.6 39 C31 46 19 46.6 11.6 40.6 C4 34 2.4 25.6 5 16.4 C7.4 8.4 16 4.6 25 3.6 Z" fill="#FF9A5C"/>
    <path d="M19.6 27.4 A9 9 0 1 0 37.6 27.4 A9 9 0 1 0 19.6 27.4 Z" fill="#ffe9db"/>
    </g>
    <g data-part="nucleus">
    <path class="sh" d="M23.6 27.4 A5 5 0 1 0 33.6 27.4 A5 5 0 1 0 23.6 27.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M23.6 27.4 A5 5 0 1 0 33.6 27.4 A5 5 0 1 0 23.6 27.4 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="bits">
    <circle cx="14" cy="17" r="2.4" fill="#c17751"/>
    <circle cx="15" cy="30.6" r="2" fill="#c17751"/>
    <circle cx="26" cy="11.4" r="2" fill="#c17751"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wall">
    <path class="gap" d="M25 3.6 C34 2.6 43.6 9 44 19 C44.4 28 41 33 36.6 39 C31 46 19 46.6 11.6 40.6 C4 34 2.4 25.6 5 16.4 C7.4 8.4 16 4.6 25 3.6 Z"/>
    <path d="M25 3.6 C34 2.6 43.6 9 44 19 C44.4 28 41 33 36.6 39 C31 46 19 46.6 11.6 40.6 C4 34 2.4 25.6 5 16.4 C7.4 8.4 16 4.6 25 3.6 Z"/>
    <path class="ko" d="M19.6 27.4 A9 9 0 1 0 37.6 27.4 A9 9 0 1 0 19.6 27.4 Z"/>
    </g>
    <g data-part="nucleus">
    <path class="gap" d="M23.6 27.4 A5 5 0 1 0 33.6 27.4 A5 5 0 1 0 23.6 27.4 Z"/>
    <path d="M23.6 27.4 A5 5 0 1 0 33.6 27.4 A5 5 0 1 0 23.6 27.4 Z"/>
    </g>
    <g data-part="bits">
    <circle class="ko" cx="14" cy="17" r="2.4"/>
    <circle class="ko" cx="15" cy="30.6" r="2"/>
    <circle class="ko" cx="26" cy="11.4" r="2"/>
    </g>`,
  line: `
    <g data-part="wall">
    <path class="s" d="M25 3.6 C34 2.6 43.6 9 44 19 C44.4 28 41 33 36.6 39 C31 46 19 46.6 11.6 40.6 C4 34 2.4 25.6 5 16.4 C7.4 8.4 16 4.6 25 3.6 Z"/>
    <path class="s lt" d="M19.6 27.4 A9 9 0 1 0 37.6 27.4 A9 9 0 1 0 19.6 27.4 Z"/>
    </g>
    <g data-part="nucleus">
    <path class="s ac" d="M23.6 27.4 A5 5 0 1 0 33.6 27.4 A5 5 0 1 0 23.6 27.4 Z"/>
    </g>
    <g data-part="bits">
    <circle class="dot" cx="14" cy="17" r="2.04"/>
    <circle class="dot" cx="15" cy="30.6" r="1.7"/>
    <circle class="dot" cx="26" cy="11.4" r="1.7"/>
    </g>`,
  pen: { 0: [15.8, 7.4] },
  parts: { wall: null, nucleus: null, bits: null },
  motion: [
    { verb: "slide", part: "nucleus", by: [-4, -2], hold: 260, sfx: "bubble" },
    { verb: "pop", part: "wall", scale: 1.04, sfx: "none" },
  ],
};
