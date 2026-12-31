// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "action-camera", label: "Action camera", group: "Gear & gadgets", story: "Ready to get wet", color: "#4A90FF", accent: "#FF5263",
  body: "plastic", size: 0.2,
  glass: { front: ["body"], back: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10 9 H38 A6 6 0 0 1 44 15 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V15 A6 6 0 0 1 10 9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 9 H38 A6 6 0 0 1 44 15 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V15 A6 6 0 0 1 10 9 Z" fill="#4A90FF"/>
    <path d="M23 22 A8 8 0 1 0 39 22 A8 8 0 1 0 23 22 Z" fill="#d7e7ff"/>
    <path d="M10.4 15 H17.6 A1.4 1.4 0 0 1 19 16.4 V21.6 A1.4 1.4 0 0 1 17.6 23 H10.4 A1.4 1.4 0 0 1 9 21.6 V16.4 A1.4 1.4 0 0 1 10.4 15 Z" fill="#26315C"/>
    <circle cx="31" cy="22" r="3.2" fill="#26315C"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M11 4 H18 A2 2 0 0 1 20 6 V8 A2 2 0 0 1 18 10 H11 A2 2 0 0 1 9 8 V6 A2 2 0 0 1 11 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 4 H18 A2 2 0 0 1 20 6 V8 A2 2 0 0 1 18 10 H11 A2 2 0 0 1 9 8 V6 A2 2 0 0 1 11 4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10 9 H38 A6 6 0 0 1 44 15 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V15 A6 6 0 0 1 10 9 Z"/>
    <path d="M10 9 H38 A6 6 0 0 1 44 15 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V15 A6 6 0 0 1 10 9 Z"/>
    <path class="ko" d="M23 22 A8 8 0 1 0 39 22 A8 8 0 1 0 23 22 Z"/>
    <path class="ko" d="M10.4 15 H17.6 A1.4 1.4 0 0 1 19 16.4 V21.6 A1.4 1.4 0 0 1 17.6 23 H10.4 A1.4 1.4 0 0 1 9 21.6 V16.4 A1.4 1.4 0 0 1 10.4 15 Z"/>
    <circle class="ko" cx="31" cy="22" r="3.2"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M11 4 H18 A2 2 0 0 1 20 6 V8 A2 2 0 0 1 18 10 H11 A2 2 0 0 1 9 8 V6 A2 2 0 0 1 11 4 Z"/>
    <path d="M11 4 H18 A2 2 0 0 1 20 6 V8 A2 2 0 0 1 18 10 H11 A2 2 0 0 1 9 8 V6 A2 2 0 0 1 11 4 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10 9 H38 A6 6 0 0 1 44 15 V35 A6 6 0 0 1 38 41 H10 A6 6 0 0 1 4 35 V15 A6 6 0 0 1 10 9 Z"/>
    <path class="s lt" d="M23 22 A8 8 0 1 0 39 22 A8 8 0 1 0 23 22 Z"/>
    <path class="s lt" d="M10.4 15 H17.6 A1.4 1.4 0 0 1 19 16.4 V21.6 A1.4 1.4 0 0 1 17.6 23 H10.4 A1.4 1.4 0 0 1 9 21.6 V16.4 A1.4 1.4 0 0 1 10.4 15 Z"/>
    <circle class="dot" cx="31" cy="22" r="2.72"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M11 4 H18 A2 2 0 0 1 20 6 V8 A2 2 0 0 1 18 10 H11 A2 2 0 0 1 9 8 V6 A2 2 0 0 1 11 4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { body: null, button: null },
  motion: [
    { verb: "slide", part: "button", by: [0, 2.4], hold: 50, sfx: "shutter" },
  ],
};
