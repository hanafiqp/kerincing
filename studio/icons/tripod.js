// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tripod", label: "Tripod", group: "Photo & video", story: "Stands level", color: "#7C8DB5", accent: "#FF5263",
  body: "metal", size: 1.4,
  glass: { front: ["legs"], back: ["head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="legs">
    <path class="sh" d="M22.04 19.8 A2.3 2.3 0 0 1 25.96 22.2 L11.96 45.2 A2.3 2.3 0 0 1 8.04 42.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.04 19.8 A2.3 2.3 0 0 1 25.96 22.2 L11.96 45.2 A2.3 2.3 0 0 1 8.04 42.8 Z" fill="#7C8DB5"/>
    <path class="sh" d="M21.7 21 A2.3 2.3 0 0 1 26.3 21 L26.3 44 A2.3 2.3 0 0 1 21.7 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.7 21 A2.3 2.3 0 0 1 26.3 21 L26.3 44 A2.3 2.3 0 0 1 21.7 44 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.04 22.2 A2.3 2.3 0 0 1 25.96 19.8 L39.96 42.8 A2.3 2.3 0 0 1 36.04 45.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.04 22.2 A2.3 2.3 0 0 1 25.96 19.8 L39.96 42.8 A2.3 2.3 0 0 1 36.04 45.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M15 4 H29 A3 3 0 0 1 32 7 V15 A3 3 0 0 1 29 18 H15 A3 3 0 0 1 12 15 V7 A3 3 0 0 1 15 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 4 H29 A3 3 0 0 1 32 7 V15 A3 3 0 0 1 29 18 H15 A3 3 0 0 1 12 15 V7 A3 3 0 0 1 15 4 Z" fill="#FF5263"/>
    <path class="sh" d="M32.6 7 H36.4 A1.6 1.6 0 0 1 38 8.6 V13.4 A1.6 1.6 0 0 1 36.4 15 H32.6 A1.6 1.6 0 0 1 31 13.4 V8.6 A1.6 1.6 0 0 1 32.6 7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.6 7 H36.4 A1.6 1.6 0 0 1 38 8.6 V13.4 A1.6 1.6 0 0 1 36.4 15 H32.6 A1.6 1.6 0 0 1 31 13.4 V8.6 A1.6 1.6 0 0 1 32.6 7 Z" fill="#FF5263"/>
    <circle cx="19" cy="11" r="2.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="legs">
    <path class="gap" d="M22.04 19.8 A2.3 2.3 0 0 1 25.96 22.2 L11.96 45.2 A2.3 2.3 0 0 1 8.04 42.8 Z"/>
    <path d="M22.04 19.8 A2.3 2.3 0 0 1 25.96 22.2 L11.96 45.2 A2.3 2.3 0 0 1 8.04 42.8 Z"/>
    <path class="gap" d="M21.7 21 A2.3 2.3 0 0 1 26.3 21 L26.3 44 A2.3 2.3 0 0 1 21.7 44 Z"/>
    <path d="M21.7 21 A2.3 2.3 0 0 1 26.3 21 L26.3 44 A2.3 2.3 0 0 1 21.7 44 Z"/>
    <path class="gap" d="M22.04 22.2 A2.3 2.3 0 0 1 25.96 19.8 L39.96 42.8 A2.3 2.3 0 0 1 36.04 45.2 Z"/>
    <path d="M22.04 22.2 A2.3 2.3 0 0 1 25.96 19.8 L39.96 42.8 A2.3 2.3 0 0 1 36.04 45.2 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M15 4 H29 A3 3 0 0 1 32 7 V15 A3 3 0 0 1 29 18 H15 A3 3 0 0 1 12 15 V7 A3 3 0 0 1 15 4 Z"/>
    <path d="M15 4 H29 A3 3 0 0 1 32 7 V15 A3 3 0 0 1 29 18 H15 A3 3 0 0 1 12 15 V7 A3 3 0 0 1 15 4 Z"/>
    <path class="gap" d="M32.6 7 H36.4 A1.6 1.6 0 0 1 38 8.6 V13.4 A1.6 1.6 0 0 1 36.4 15 H32.6 A1.6 1.6 0 0 1 31 13.4 V8.6 A1.6 1.6 0 0 1 32.6 7 Z"/>
    <path d="M32.6 7 H36.4 A1.6 1.6 0 0 1 38 8.6 V13.4 A1.6 1.6 0 0 1 36.4 15 H32.6 A1.6 1.6 0 0 1 31 13.4 V8.6 A1.6 1.6 0 0 1 32.6 7 Z"/>
    <circle class="ko" cx="19" cy="11" r="2.4"/>
    </g>`,
  line: `
    <g data-part="legs">
    <path class="s" d="M22.04 19.8 A2.3 2.3 0 0 1 25.96 22.2 L11.96 45.2 A2.3 2.3 0 0 1 8.04 42.8 Z"/>
    <path class="s" d="M21.7 21 A2.3 2.3 0 0 1 26.3 21 L26.3 44 A2.3 2.3 0 0 1 21.7 44 Z"/>
    <path class="s" d="M22.04 22.2 A2.3 2.3 0 0 1 25.96 19.8 L39.96 42.8 A2.3 2.3 0 0 1 36.04 45.2 Z"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M15 4 H29 A3 3 0 0 1 32 7 V15 A3 3 0 0 1 29 18 H15 A3 3 0 0 1 12 15 V7 A3 3 0 0 1 15 4 Z"/>
    <path class="s ac" d="M32.6 7 H36.4 A1.6 1.6 0 0 1 38 8.6 V13.4 A1.6 1.6 0 0 1 36.4 15 H32.6 A1.6 1.6 0 0 1 31 13.4 V8.6 A1.6 1.6 0 0 1 32.6 7 Z"/>
    <circle class="dot" cx="19" cy="11" r="2.04"/>
    </g>`,
  pen: { 0: "M24.42 20.32 L9.58 44.68", 1: "M24 20.2 L24 44.8", 2: "M23.58 20.32 L38.42 44.68", 3: [6.2, 5.6] },
  parts: { legs: null, head: null },
  motion: [
    { verb: "ring", part: "head", pivot: [24, 20], amp: 9, cycles: 2, tone: "none", sfx: "click" },
  ],
};
