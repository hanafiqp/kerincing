// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "columns-4", label: "Columns 4", group: "Layout", story: "Four columns rise in turn", color: "#FF6FA5",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M7 5 H9.4 A3 3 0 0 1 12.4 8 V40 A3 3 0 0 1 9.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M7 5 H9.4 A3 3 0 0 1 12.4 8 V40 A3 3 0 0 1 9.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M17.53 5 H19.93 A3 3 0 0 1 22.93 8 V40 A3 3 0 0 1 19.93 43 H17.53 A3 3 0 0 1 14.53 40 V8 A3 3 0 0 1 17.53 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M17.53 5 H19.93 A3 3 0 0 1 22.93 8 V40 A3 3 0 0 1 19.93 43 H17.53 A3 3 0 0 1 14.53 40 V8 A3 3 0 0 1 17.53 5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="c3">
    <path class="sh" d="M28.07 5 H30.47 A3 3 0 0 1 33.47 8 V40 A3 3 0 0 1 30.47 43 H28.07 A3 3 0 0 1 25.07 40 V8 A3 3 0 0 1 28.07 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M28.07 5 H30.47 A3 3 0 0 1 33.47 8 V40 A3 3 0 0 1 30.47 43 H28.07 A3 3 0 0 1 25.07 40 V8 A3 3 0 0 1 28.07 5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="c4">
    <path class="sh" d="M38.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H38.6 A3 3 0 0 1 35.6 40 V8 A3 3 0 0 1 38.6 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M38.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H38.6 A3 3 0 0 1 35.6 40 V8 A3 3 0 0 1 38.6 5 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M7 5 H9.4 A3 3 0 0 1 12.4 8 V40 A3 3 0 0 1 9.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    <path d="M7 5 H9.4 A3 3 0 0 1 12.4 8 V40 A3 3 0 0 1 9.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M17.53 5 H19.93 A3 3 0 0 1 22.93 8 V40 A3 3 0 0 1 19.93 43 H17.53 A3 3 0 0 1 14.53 40 V8 A3 3 0 0 1 17.53 5 Z"/>
    <path d="M17.53 5 H19.93 A3 3 0 0 1 22.93 8 V40 A3 3 0 0 1 19.93 43 H17.53 A3 3 0 0 1 14.53 40 V8 A3 3 0 0 1 17.53 5 Z"/>
    </g>
    <g data-part="c3">
    <path class="gap" d="M28.07 5 H30.47 A3 3 0 0 1 33.47 8 V40 A3 3 0 0 1 30.47 43 H28.07 A3 3 0 0 1 25.07 40 V8 A3 3 0 0 1 28.07 5 Z"/>
    <path d="M28.07 5 H30.47 A3 3 0 0 1 33.47 8 V40 A3 3 0 0 1 30.47 43 H28.07 A3 3 0 0 1 25.07 40 V8 A3 3 0 0 1 28.07 5 Z"/>
    </g>
    <g data-part="c4">
    <path class="gap" d="M38.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H38.6 A3 3 0 0 1 35.6 40 V8 A3 3 0 0 1 38.6 5 Z"/>
    <path d="M38.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H38.6 A3 3 0 0 1 35.6 40 V8 A3 3 0 0 1 38.6 5 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M7 5 H9.4 A3 3 0 0 1 12.4 8 V40 A3 3 0 0 1 9.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M17.53 5 H19.93 A3 3 0 0 1 22.93 8 V40 A3 3 0 0 1 19.93 43 H17.53 A3 3 0 0 1 14.53 40 V8 A3 3 0 0 1 17.53 5 Z"/>
    </g>
    <g data-part="c3">
    <path class="s" d="M28.07 5 H30.47 A3 3 0 0 1 33.47 8 V40 A3 3 0 0 1 30.47 43 H28.07 A3 3 0 0 1 25.07 40 V8 A3 3 0 0 1 28.07 5 Z"/>
    </g>
    <g data-part="c4">
    <path class="s" d="M38.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H38.6 A3 3 0 0 1 35.6 40 V8 A3 3 0 0 1 38.6 5 Z"/>
    </g>`,
  pen: { 0: [74.6, 6.4], 3: [9.2, 6.4] },
  parts: { c1: null, c2: null, c3: null, c4: null },
  motion: [
    { verb: "slide", part: "c1", by: [0, -3], hold: 40, sfx: "rows", delay: 0 },
    { verb: "slide", part: "c2", by: [0, -3], hold: 40, sfx: "none", delay: 90 },
    { verb: "slide", part: "c3", by: [0, -3], hold: 40, sfx: "none", delay: 180 },
    { verb: "slide", part: "c4", by: [0, -3], hold: 40, sfx: "none", delay: 270 },
  ],
};
