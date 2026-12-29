// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "submarine-periscope", label: "Submarine periscope", group: "Beach & sea", story: "Peeks above the waves", color: "#FFBE2E", accent: "#4A90FF",
  body: "metal", size: 3,
  glass: { front: ["sea"], back: ["scope", "lens"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="scope">
    <path class="sh" d="M21 34 Q24 34 24 31 L24 17 Q24 13 28 13 L30 13 Q33 13 33 10 L33 8 Q33 5 30 5 L20 5 Q16 5 16 9 L16 31 Q16 34 19 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21 34 Q24 34 24 31 L24 17 Q24 13 28 13 L30 13 Q33 13 33 10 L33 8 Q33 5 30 5 L20 5 Q16 5 16 9 L16 31 Q16 34 19 34 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="lens">
    <path class="sh" d="M29.6 9.4 A5.4 5.4 0 1 0 40.4 9.4 A5.4 5.4 0 1 0 29.6 9.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M29.6 9.4 A5.4 5.4 0 1 0 40.4 9.4 A5.4 5.4 0 1 0 29.6 9.4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sea">
    <path class="sh" d="M3 31 C10 28 17 33.4 24 31 C31 28.6 38 33.4 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 31 C10 28 17 33.4 24 31 C31 28.6 38 33.4 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="scope">
    <path class="gap" d="M21 34 Q24 34 24 31 L24 17 Q24 13 28 13 L30 13 Q33 13 33 10 L33 8 Q33 5 30 5 L20 5 Q16 5 16 9 L16 31 Q16 34 19 34 Z"/>
    <path d="M21 34 Q24 34 24 31 L24 17 Q24 13 28 13 L30 13 Q33 13 33 10 L33 8 Q33 5 30 5 L20 5 Q16 5 16 9 L16 31 Q16 34 19 34 Z"/>
    </g>
    <g data-part="lens">
    <path class="gap" d="M29.6 9.4 A5.4 5.4 0 1 0 40.4 9.4 A5.4 5.4 0 1 0 29.6 9.4 Z"/>
    <path d="M29.6 9.4 A5.4 5.4 0 1 0 40.4 9.4 A5.4 5.4 0 1 0 29.6 9.4 Z"/>
    </g>
    <g data-part="sea">
    <path class="gap" d="M3 31 C10 28 17 33.4 24 31 C31 28.6 38 33.4 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path d="M3 31 C10 28 17 33.4 24 31 C31 28.6 38 33.4 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>`,
  line: `
    <g data-part="scope">
    <path class="s" d="M21 34 Q24 34 24 31 L24 17 Q24 13 28 13 L30 13 Q33 13 33 10 L33 8 Q33 5 30 5 L20 5 Q16 5 16 9 L16 31 Q16 34 19 34 Z"/>
    </g>
    <g data-part="lens">
    <path class="s ac" d="M29.6 9.4 A5.4 5.4 0 1 0 40.4 9.4 A5.4 5.4 0 1 0 29.6 9.4 Z"/>
    </g>
    <g data-part="sea">
    <path class="s ac" d="M3 31 C10 28 17 33.4 24 31 C31 28.6 38 33.4 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>`,
  parts: { scope: null, lens: null, sea: null },
  motion: [
    { verb: "slide", part: "scope", by: [0, -3], hold: 50, sfx: "water" },
    { verb: "slide", part: "lens", by: [0, -3], hold: 50, sfx: "none" },
  ],
};
