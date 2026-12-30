// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "egg-crack", label: "Egg crack", group: "Food", story: "Cracks open", color: "#E9B872", accent: "#FFBE2E",
  body: "ceramic", size: 0.1,
  glass: { front: ["top", "low"], back: ["yolk"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M7 25 L13 30 L18.4 24.4 L24 30 L29.6 24.4 L35 30 L41 25 C42 36 34.6 44.6 24 44.6 C13.4 44.6 6 36 7 25 Z" fill="#b18d61" transform="translate(0 1.6)"/>
    <path d="M7 25 L13 30 L18.4 24.4 L24 30 L29.6 24.4 L35 30 L41 25 C42 36 34.6 44.6 24 44.6 C13.4 44.6 6 36 7 25 Z" fill="#E9B872"/>
    </g>
    <g data-part="yolk">
    <path class="sh" d="M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M7.6 19.4 C9.6 10.4 16.6 3.4 24 3.4 C31.4 3.4 38.4 10.4 40.4 19.4 L35 24 L29.6 18.4 L24 24 L18.4 18.4 L13 24 Z" fill="#b18d61" transform="translate(0 1.6)"/>
    <path d="M7.6 19.4 C9.6 10.4 16.6 3.4 24 3.4 C31.4 3.4 38.4 10.4 40.4 19.4 L35 24 L29.6 18.4 L24 24 L18.4 18.4 L13 24 Z" fill="#E9B872"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M7 25 L13 30 L18.4 24.4 L24 30 L29.6 24.4 L35 30 L41 25 C42 36 34.6 44.6 24 44.6 C13.4 44.6 6 36 7 25 Z"/>
    <path d="M7 25 L13 30 L18.4 24.4 L24 30 L29.6 24.4 L35 30 L41 25 C42 36 34.6 44.6 24 44.6 C13.4 44.6 6 36 7 25 Z"/>
    </g>
    <g data-part="yolk">
    <path class="gap" d="M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z"/>
    <path d="M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M7.6 19.4 C9.6 10.4 16.6 3.4 24 3.4 C31.4 3.4 38.4 10.4 40.4 19.4 L35 24 L29.6 18.4 L24 24 L18.4 18.4 L13 24 Z"/>
    <path d="M7.6 19.4 C9.6 10.4 16.6 3.4 24 3.4 C31.4 3.4 38.4 10.4 40.4 19.4 L35 24 L29.6 18.4 L24 24 L18.4 18.4 L13 24 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s" d="M7 25 L13 30 L18.4 24.4 L24 30 L29.6 24.4 L35 30 L41 25 C42 36 34.6 44.6 24 44.6 C13.4 44.6 6 36 7 25 Z"/>
    </g>
    <g data-part="yolk">
    <path class="s ac" d="M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M7.6 19.4 C9.6 10.4 16.6 3.4 24 3.4 C31.4 3.4 38.4 10.4 40.4 19.4 L35 24 L29.6 18.4 L24 24 L18.4 18.4 L13 24 Z"/>
    </g>`,
  pen: { 0: [48.8, 7.3], 2: [33.8, 6.7] },
  parts: { low: null, yolk: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 160, sfx: "crack" },
  ],
};
