// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "form-download", label: "Form download", group: "Desk & paper actions", story: "Form slides in, arrow drops in", color: "#A35CF0", accent: "#2FC274", accent2: "#FFC933",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [33.2, 7.4], 1: "M13.8 13.5 L34.2 13.5", 2: "M13.8 24.5 L34.2 24.5", 3: "M34.2 35.5 L22.8 35.5" },
  parts: { base: null, f1: "base", f2: "base", send: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
