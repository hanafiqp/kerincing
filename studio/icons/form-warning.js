// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "form-warning", label: "Form warning", group: "Desk & paper actions", story: "Form slides in, warning wobbles", color: "#A35CF0", accent: "#FFC83D", accent2: "#FFC933",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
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
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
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
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 0: [33.2, 7.4], 1: "M13.8 13.5 L34.2 13.5", 2: "M13.8 24.5 L34.2 24.5", 3: "M34.2 35.5 L22.8 35.5" },
  parts: { base: null, f1: "base", f2: "base", send: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
