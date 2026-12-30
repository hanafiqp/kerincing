// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cave", label: "Cave", group: "Parks & fairs", story: "An echo answers", color: "#8A7A9B",
  body: "stone", size: 6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hill">
    <path class="sh" d="M3 41 C5 26 10 20 15 17 C17 9 27 4 33 11 C41 13 44 28 45 41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#6a5f7f" transform="translate(0 1.6)"/>
    <path d="M3 41 C5 26 10 20 15 17 C17 9 27 4 33 11 C41 13 44 28 45 41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#8A7A9B"/>
    <path d="M15 44 V32.5 A8.5 8.5 0 0 1 32 32.5 V44 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hill">
    <path class="gap" d="M3 41 C5 26 10 20 15 17 C17 9 27 4 33 11 C41 13 44 28 45 41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path d="M3 41 C5 26 10 20 15 17 C17 9 27 4 33 11 C41 13 44 28 45 41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path class="ko" d="M15 44 V32.5 A8.5 8.5 0 0 1 32 32.5 V44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hill">
    <path class="s" d="M3 41 C5 26 10 20 15 17 C17 9 27 4 33 11 C41 13 44 28 45 41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path class="dot" d="M15 44 V32.5 A8.5 8.5 0 0 1 32 32.5 V44 Z"/>
    </g>
    </g>`,
  pen: { 0: [56.6, 7.4] },
  parts: { all: null, hill: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "wind" },
  ],
};
