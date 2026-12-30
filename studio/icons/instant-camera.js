// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "instant-camera", label: "Instant camera", group: "Photo & video", story: "Slides out a picture", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 0.8,
  glass: { front: ["body"], back: ["print"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V11 A6 6 0 0 1 10 5 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V11 A6 6 0 0 1 10 5 Z" fill="#FF5263"/>
    <path d="M16 18.4 A8 8 0 1 0 32 18.4 A8 8 0 1 0 16 18.4 Z" fill="#ffd9dd"/>
    <circle cx="24" cy="18.4" r="3" fill="#c14256"/>
    <circle cx="37" cy="11.4" r="2" fill="#c14256"/>
    </g>
    <g data-part="print">
    <path class="sh" d="M13.8 32.6 H34.2 A1.8 1.8 0 0 1 36 34.4 V42.8 A1.8 1.8 0 0 1 34.2 44.6 H13.8 A1.8 1.8 0 0 1 12 42.8 V34.4 A1.8 1.8 0 0 1 13.8 32.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13.8 32.6 H34.2 A1.8 1.8 0 0 1 36 34.4 V42.8 A1.8 1.8 0 0 1 34.2 44.6 H13.8 A1.8 1.8 0 0 1 12 42.8 V34.4 A1.8 1.8 0 0 1 13.8 32.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M16 18.4 A8 8 0 1 0 32 18.4 A8 8 0 1 0 16 18.4 Z"/>
    <circle class="ko" cx="24" cy="18.4" r="3"/>
    <circle class="ko" cx="37" cy="11.4" r="2"/>
    </g>
    <g data-part="print">
    <path class="gap" d="M13.8 32.6 H34.2 A1.8 1.8 0 0 1 36 34.4 V42.8 A1.8 1.8 0 0 1 34.2 44.6 H13.8 A1.8 1.8 0 0 1 12 42.8 V34.4 A1.8 1.8 0 0 1 13.8 32.6 Z"/>
    <path d="M13.8 32.6 H34.2 A1.8 1.8 0 0 1 36 34.4 V42.8 A1.8 1.8 0 0 1 34.2 44.6 H13.8 A1.8 1.8 0 0 1 12 42.8 V34.4 A1.8 1.8 0 0 1 13.8 32.6 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M16 18.4 A8 8 0 1 0 32 18.4 A8 8 0 1 0 16 18.4 Z"/>
    <circle class="dot" cx="24" cy="18.4" r="2.55"/>
    <circle class="dot" cx="37" cy="11.4" r="1.7"/>
    </g>
    <g data-part="print">
    <path class="s ac" d="M13.8 32.6 H34.2 A1.8 1.8 0 0 1 36 34.4 V42.8 A1.8 1.8 0 0 1 34.2 44.6 H13.8 A1.8 1.8 0 0 1 12 42.8 V34.4 A1.8 1.8 0 0 1 13.8 32.6 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { body: null, print: null },
  motion: [
    { verb: "press", part: "body", depth: 1.6, sfx: "shutter" },
    { verb: "slide", part: "print", by: [0, 3], hold: 160, sfx: "none" },
  ],
};
