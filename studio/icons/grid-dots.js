// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-dots", label: "Grid dots", group: "Layout", story: "Dots ripple", color: "#8B6CFF",
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M4 9 A5 5 0 1 0 14 9 A5 5 0 1 0 4 9 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4 9 A5 5 0 1 0 14 9 A5 5 0 1 0 4 9 Z" fill="#8B6CFF"/>
    <path class="sh" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z" fill="#8B6CFF"/>
    <path class="sh" d="M34 9 A5 5 0 1 0 44 9 A5 5 0 1 0 34 9 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M34 9 A5 5 0 1 0 44 9 A5 5 0 1 0 34 9 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M4 24 A5 5 0 1 0 14 24 A5 5 0 1 0 4 24 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4 24 A5 5 0 1 0 14 24 A5 5 0 1 0 4 24 Z" fill="#8B6CFF"/>
    <path class="sh" d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z" fill="#8B6CFF"/>
    <path class="sh" d="M34 24 A5 5 0 1 0 44 24 A5 5 0 1 0 34 24 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M34 24 A5 5 0 1 0 44 24 A5 5 0 1 0 34 24 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M4 39 A5 5 0 1 0 14 39 A5 5 0 1 0 4 39 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4 39 A5 5 0 1 0 14 39 A5 5 0 1 0 4 39 Z" fill="#8B6CFF"/>
    <path class="sh" d="M19 39 A5 5 0 1 0 29 39 A5 5 0 1 0 19 39 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M19 39 A5 5 0 1 0 29 39 A5 5 0 1 0 19 39 Z" fill="#8B6CFF"/>
    <path class="sh" d="M34 39 A5 5 0 1 0 44 39 A5 5 0 1 0 34 39 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M34 39 A5 5 0 1 0 44 39 A5 5 0 1 0 34 39 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M4 9 A5 5 0 1 0 14 9 A5 5 0 1 0 4 9 Z"/>
    <path d="M4 9 A5 5 0 1 0 14 9 A5 5 0 1 0 4 9 Z"/>
    <path class="gap" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path class="gap" d="M34 9 A5 5 0 1 0 44 9 A5 5 0 1 0 34 9 Z"/>
    <path d="M34 9 A5 5 0 1 0 44 9 A5 5 0 1 0 34 9 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M4 24 A5 5 0 1 0 14 24 A5 5 0 1 0 4 24 Z"/>
    <path d="M4 24 A5 5 0 1 0 14 24 A5 5 0 1 0 4 24 Z"/>
    <path class="gap" d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z"/>
    <path d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z"/>
    <path class="gap" d="M34 24 A5 5 0 1 0 44 24 A5 5 0 1 0 34 24 Z"/>
    <path d="M34 24 A5 5 0 1 0 44 24 A5 5 0 1 0 34 24 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M4 39 A5 5 0 1 0 14 39 A5 5 0 1 0 4 39 Z"/>
    <path d="M4 39 A5 5 0 1 0 14 39 A5 5 0 1 0 4 39 Z"/>
    <path class="gap" d="M19 39 A5 5 0 1 0 29 39 A5 5 0 1 0 19 39 Z"/>
    <path d="M19 39 A5 5 0 1 0 29 39 A5 5 0 1 0 19 39 Z"/>
    <path class="gap" d="M34 39 A5 5 0 1 0 44 39 A5 5 0 1 0 34 39 Z"/>
    <path d="M34 39 A5 5 0 1 0 44 39 A5 5 0 1 0 34 39 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M4 9 A5 5 0 1 0 14 9 A5 5 0 1 0 4 9 Z"/>
    <path class="s" d="M19 9 A5 5 0 1 0 29 9 A5 5 0 1 0 19 9 Z"/>
    <path class="s" d="M34 9 A5 5 0 1 0 44 9 A5 5 0 1 0 34 9 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M4 24 A5 5 0 1 0 14 24 A5 5 0 1 0 4 24 Z"/>
    <path class="s" d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z"/>
    <path class="s" d="M34 24 A5 5 0 1 0 44 24 A5 5 0 1 0 34 24 Z"/>
    </g>
    <g data-part="c">
    <path class="s" d="M4 39 A5 5 0 1 0 14 39 A5 5 0 1 0 4 39 Z"/>
    <path class="s" d="M19 39 A5 5 0 1 0 29 39 A5 5 0 1 0 19 39 Z"/>
    <path class="s" d="M34 39 A5 5 0 1 0 44 39 A5 5 0 1 0 34 39 Z"/>
    </g>`,
  pen: {},
  parts: { a: null, b: null, c: null },
  motion: [
    { verb: "pop", part: "a", scale: 1.12, sfx: "dots", delay: 0 },
    { verb: "pop", part: "b", scale: 1.12, sfx: "none", delay: 90 },
    { verb: "pop", part: "c", scale: 1.12, sfx: "none", delay: 180 },
  ],
};
