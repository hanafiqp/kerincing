// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dashcam", label: "Dashcam", group: "Gear & gadgets", story: "Saw everything", color: "#7C8DB5", accent: "#FF5263",
  body: "plastic", size: 0.2,
  glass: { front: ["body"], back: ["mount"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mount">
    <path class="sh" d="M16 4 H32 L28 13 H20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 4 H32 L28 13 H20 Z" fill="#FF5263"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M10 13 H38 A6 6 0 0 1 44 19 V31 A6 6 0 0 1 38 37 H10 A6 6 0 0 1 4 31 V19 A6 6 0 0 1 10 13 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 13 H38 A6 6 0 0 1 44 19 V31 A6 6 0 0 1 38 37 H10 A6 6 0 0 1 4 31 V19 A6 6 0 0 1 10 13 Z" fill="#7C8DB5"/>
    <path d="M11.4 25 A7.6 7.6 0 1 0 26.6 25 A7.6 7.6 0 1 0 11.4 25 Z" fill="#e2e6ef"/>
    <circle cx="19" cy="25" r="3" fill="#26315C"/>
    <circle cx="36" cy="20" r="2.2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mount">
    <path class="gap" d="M16 4 H32 L28 13 H20 Z"/>
    <path d="M16 4 H32 L28 13 H20 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M10 13 H38 A6 6 0 0 1 44 19 V31 A6 6 0 0 1 38 37 H10 A6 6 0 0 1 4 31 V19 A6 6 0 0 1 10 13 Z"/>
    <path d="M10 13 H38 A6 6 0 0 1 44 19 V31 A6 6 0 0 1 38 37 H10 A6 6 0 0 1 4 31 V19 A6 6 0 0 1 10 13 Z"/>
    <path class="ko" d="M11.4 25 A7.6 7.6 0 1 0 26.6 25 A7.6 7.6 0 1 0 11.4 25 Z"/>
    <circle class="ko" cx="19" cy="25" r="3"/>
    <circle class="ko" cx="36" cy="20" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mount">
    <path class="s ac" d="M16 4 H32 L28 13 H20 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M10 13 H38 A6 6 0 0 1 44 19 V31 A6 6 0 0 1 38 37 H10 A6 6 0 0 1 4 31 V19 A6 6 0 0 1 10 13 Z"/>
    <path class="s lt" d="M11.4 25 A7.6 7.6 0 1 0 26.6 25 A7.6 7.6 0 1 0 11.4 25 Z"/>
    <circle class="dot" cx="19" cy="25" r="2.55"/>
    <circle class="dot" cx="36" cy="20" r="1.87"/>
    </g>
    </g>`,
  pen: { 1: [38, 7.4] },
  parts: { all: null, mount: "all", body: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "beep" },
  ],
};
