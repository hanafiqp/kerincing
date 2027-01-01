// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "input-error", label: "Input error", group: "UI parts", story: "That is not an email", color: "#FF5263", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["mark"], back: ["field", "hint"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="field">
    <path class="sh" d="M7.6 8 H40.4 A5 5 0 0 1 45.4 13 V21 A5 5 0 0 1 40.4 26 H7.6 A5 5 0 0 1 2.6 21 V13 A5 5 0 0 1 7.6 8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7.6 8 H40.4 A5 5 0 0 1 45.4 13 V21 A5 5 0 0 1 40.4 26 H7.6 A5 5 0 0 1 2.6 21 V13 A5 5 0 0 1 7.6 8 Z" fill="#FF5263"/>
    <path d="M11 17 L25 17" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M32 17 A5 5 0 1 0 42 17 A5 5 0 1 0 32 17 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M32 17 A5 5 0 1 0 42 17 A5 5 0 1 0 32 17 Z" fill="#fff"/>
    <path d="M37 14 L37 17" fill="none" stroke="#FF5263" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="37" cy="19.9" r="1.3" fill="#FF5263"/>
    </g>
    <g data-part="hint">
    <path class="sh" d="M6 37.1 A2.1 2.1 0 0 1 6 32.9 L32 32.9 A2.1 2.1 0 0 1 32 37.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 37.1 A2.1 2.1 0 0 1 6 32.9 L32 32.9 A2.1 2.1 0 0 1 32 37.1 Z" fill="#7C8DB5"/>
    <path class="sh" d="M6 44.5 A2.1 2.1 0 0 1 6 40.3 L20 40.3 A2.1 2.1 0 0 1 20 44.5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 44.5 A2.1 2.1 0 0 1 6 40.3 L20 40.3 A2.1 2.1 0 0 1 20 44.5 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="field">
    <path class="gap" d="M7.6 8 H40.4 A5 5 0 0 1 45.4 13 V21 A5 5 0 0 1 40.4 26 H7.6 A5 5 0 0 1 2.6 21 V13 A5 5 0 0 1 7.6 8 Z"/>
    <path d="M7.6 8 H40.4 A5 5 0 0 1 45.4 13 V21 A5 5 0 0 1 40.4 26 H7.6 A5 5 0 0 1 2.6 21 V13 A5 5 0 0 1 7.6 8 Z"/>
    <path class="ko" d="M11 17.14 Q11 18.84 12.7 18.84 L23.3 18.84 Q25 18.84 25 17.14 L25 16.86 Q25 15.16 23.3 15.16 L12.7 15.16 Q11 15.16 11 16.86 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M32 17 A5 5 0 1 0 42 17 A5 5 0 1 0 32 17 Z"/>
    <path d="M32 17 A5 5 0 1 0 42 17 A5 5 0 1 0 32 17 Z"/>
    <path class="ko" d="M36.9 14 Q35.7 14 35.7 15.2 L35.7 15.8 Q35.7 17 36.9 17 L37.1 17 Q38.3 17 38.3 15.8 L38.3 15.2 Q38.3 14 37.1 14 Z"/>
    <circle class="ko" cx="37" cy="19.9" r="1.3"/>
    </g>
    <g data-part="hint">
    <path class="gap" d="M6 37.1 A2.1 2.1 0 0 1 6 32.9 L32 32.9 A2.1 2.1 0 0 1 32 37.1 Z"/>
    <path d="M6 37.1 A2.1 2.1 0 0 1 6 32.9 L32 32.9 A2.1 2.1 0 0 1 32 37.1 Z"/>
    <path class="gap" d="M6 44.5 A2.1 2.1 0 0 1 6 40.3 L20 40.3 A2.1 2.1 0 0 1 20 44.5 Z"/>
    <path d="M6 44.5 A2.1 2.1 0 0 1 6 40.3 L20 40.3 A2.1 2.1 0 0 1 20 44.5 Z"/>
    </g>`,
  line: `
    <g data-part="field">
    <path class="s" d="M7.6 8 H40.4 A5 5 0 0 1 45.4 13 V21 A5 5 0 0 1 40.4 26 H7.6 A5 5 0 0 1 2.6 21 V13 A5 5 0 0 1 7.6 8 Z"/>
    <path d="M11 17 L25 17"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M32 17 A5 5 0 1 0 42 17 A5 5 0 1 0 32 17 Z"/>
    <path d="M37 14 L37 17"/>
    <circle class="dot" cx="37" cy="19.9" r="1.3"/>
    </g>
    <g data-part="hint">
    <path class="s ac" d="M6 37.1 A2.1 2.1 0 0 1 6 32.9 L32 32.9 A2.1 2.1 0 0 1 32 37.1 Z"/>
    <path class="s ac" d="M6 44.5 A2.1 2.1 0 0 1 6 40.3 L20 40.3 A2.1 2.1 0 0 1 20 44.5 Z"/>
    </g>`,
  pen: { 0: [23.6, 7.4], 5: "M5.4 35 L32.6 35", 6: "M5.4 42.4 L20.6 42.4" },
  parts: { field: null, mark: null, hint: null },
  motion: [
    { verb: "ring", part: "field", pivot: [24, 17], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "deny" },
    { verb: "ring", part: "mark", pivot: [24, 17], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "none" },
  ],
};
