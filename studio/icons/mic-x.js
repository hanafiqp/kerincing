// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mic-x", label: "Mic x", group: "Media controls", story: "Mic drops, x shakes no", color: "#6E7BFF", accent: "#FF5263",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["stand", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#FF5263"/>
    <path d="M31.07 32.13 A1.45 1.45 0 0 1 33.13 30.07 L38.93 35.87 A1.45 1.45 0 0 1 36.87 37.93 Z" fill="#fff"/>
    <path d="M36.87 30.07 A1.45 1.45 0 0 1 38.93 32.13 L33.13 37.93 A1.45 1.45 0 0 1 31.07 35.87 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path class="ko" d="M31.07 32.13 A1.45 1.45 0 0 1 33.13 30.07 L38.93 35.87 A1.45 1.45 0 0 1 36.87 37.93 Z"/>
    <path class="ko" d="M36.87 30.07 A1.45 1.45 0 0 1 38.93 32.13 L33.13 37.93 A1.45 1.45 0 0 1 31.07 35.87 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35" cy="34" r="8.7"/>
    <path d="M32.1 31.1 L37.9 36.9 M37.9 31.1 L32.1 36.9"/>
    </g>`,
  pen: { 0: [90.2, 7.4], 1: [6.2, 6.2] },
  parts: { stand: null, head: null, mark: null },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "click" },
    { verb: "ring", part: "mark", pivot: [35, 34], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
