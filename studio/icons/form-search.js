// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "form-search", label: "Form search", group: "Desk & paper actions", story: "Form slides in, lens looks round", color: "#A35CF0", accent: "#46C8FF", accent2: "#FFC933",
  body: "paper", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12 4 H36 A5 5 0 0 1 41 9 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V9 A5 5 0 0 1 12 4 Z" fill="#7c46b6" transform="translate(0 1.4)"/>
    <path d="M12 4 H36 A5 5 0 0 1 41 9 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V9 A5 5 0 0 1 12 4 Z" fill="#A35CF0"/>
    <g data-part="f1">
    <path d="M15 10 H33 A2.5 2.5 0 0 1 35.5 12.5 V14.5 A2.5 2.5 0 0 1 33 17 H15 A2.5 2.5 0 0 1 12.5 14.5 V12.5 A2.5 2.5 0 0 1 15 10 Z" fill="#FFF6DF"/>
    </g>
    <g data-part="f2">
    <path d="M15 21 H33 A2.5 2.5 0 0 1 35.5 23.5 V25.5 A2.5 2.5 0 0 1 33 28 H15 A2.5 2.5 0 0 1 12.5 25.5 V23.5 A2.5 2.5 0 0 1 15 21 Z" fill="#FFF6DF"/>
    </g>
    <g data-part="send">
    <path d="M25 32 H32 A3.5 3.5 0 0 1 35.5 35.5 V35.5 A3.5 3.5 0 0 1 32 39 H25 A3.5 3.5 0 0 1 21.5 35.5 V35.5 A3.5 3.5 0 0 1 25 32 Z" fill="#FFC933"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M12 4 H36 A5 5 0 0 1 41 9 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V9 A5 5 0 0 1 12 4 Z"/>
    <g data-part="f1">
    <path class="ko" d="M15 10 H33 A2.5 2.5 0 0 1 35.5 12.5 V14.5 A2.5 2.5 0 0 1 33 17 H15 A2.5 2.5 0 0 1 12.5 14.5 V12.5 A2.5 2.5 0 0 1 15 10 Z"/>
    </g>
    <g data-part="f2">
    <path class="ko" d="M15 21 H33 A2.5 2.5 0 0 1 35.5 23.5 V25.5 A2.5 2.5 0 0 1 33 28 H15 A2.5 2.5 0 0 1 12.5 25.5 V23.5 A2.5 2.5 0 0 1 15 21 Z"/>
    </g>
    <g data-part="send">
    <path class="ko" d="M25 32 H32 A3.5 3.5 0 0 1 35.5 35.5 V35.5 A3.5 3.5 0 0 1 32 39 H25 A3.5 3.5 0 0 1 21.5 35.5 V35.5 A3.5 3.5 0 0 1 25 32 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M12 4 H36 A5 5 0 0 1 41 9 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V9 A5 5 0 0 1 12 4 Z"/>
    <g data-part="f1">
    <path class="s lt" d="M15 10 H33 A2.5 2.5 0 0 1 35.5 12.5 V14.5 A2.5 2.5 0 0 1 33 17 H15 A2.5 2.5 0 0 1 12.5 14.5 V12.5 A2.5 2.5 0 0 1 15 10 Z"/>
    </g>
    <g data-part="f2">
    <path class="s lt" d="M15 21 H33 A2.5 2.5 0 0 1 35.5 23.5 V25.5 A2.5 2.5 0 0 1 33 28 H15 A2.5 2.5 0 0 1 12.5 25.5 V23.5 A2.5 2.5 0 0 1 15 21 Z"/>
    </g>
    <g data-part="send">
    <path class="s a2" d="M25 32 H32 A3.5 3.5 0 0 1 35.5 35.5 V35.5 A3.5 3.5 0 0 1 32 39 H25 A3.5 3.5 0 0 1 21.5 35.5 V35.5 A3.5 3.5 0 0 1 25 32 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [33.2, 7.4], 1: "M13.8 13.5 L34.2 13.5", 2: "M13.8 24.5 L34.2 24.5", 3: "M34.2 35.5 L22.8 35.5", 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, f1: "base", f2: "base", send: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
