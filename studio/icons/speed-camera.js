// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "speed-camera", label: "Speed camera", group: "Street", story: "Smile, too fast", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 2,
  glass: { front: ["box"], back: ["pole"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M21.3 26 A2.7 2.7 0 0 1 26.7 26 L26.7 44.4 A2.7 2.7 0 0 1 21.3 44.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.3 26 A2.7 2.7 0 0 1 26.7 26 L26.7 44.4 A2.7 2.7 0 0 1 21.3 44.4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M10 6 H38 A4 4 0 0 1 42 10 V25 A4 4 0 0 1 38 29 H10 A4 4 0 0 1 6 25 V10 A4 4 0 0 1 10 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V25 A4 4 0 0 1 38 29 H10 A4 4 0 0 1 6 25 V10 A4 4 0 0 1 10 6 Z" fill="#FFBE2E"/>
    <path d="M29 21.4 L36 21.4" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.4 17.4 A5.6 5.6 0 1 0 22.6 17.4 A5.6 5.6 0 1 0 11.4 17.4 Z" fill="#26315C"/>
    <circle cx="32" cy="13" r="2.6" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M21.3 26 A2.7 2.7 0 0 1 26.7 26 L26.7 44.4 A2.7 2.7 0 0 1 21.3 44.4 Z"/>
    <path d="M21.3 26 A2.7 2.7 0 0 1 26.7 26 L26.7 44.4 A2.7 2.7 0 0 1 21.3 44.4 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M10 6 H38 A4 4 0 0 1 42 10 V25 A4 4 0 0 1 38 29 H10 A4 4 0 0 1 6 25 V10 A4 4 0 0 1 10 6 Z"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V25 A4 4 0 0 1 38 29 H10 A4 4 0 0 1 6 25 V10 A4 4 0 0 1 10 6 Z"/>
    <path class="ko" d="M29 21.5 Q29 22.8 30.3 22.8 L34.7 22.8 Q36 22.8 36 21.5 L36 21.3 Q36 20 34.7 20 L30.3 20 Q29 20 29 21.3 Z"/>
    <path class="ko" d="M11.4 17.4 A5.6 5.6 0 1 0 22.6 17.4 A5.6 5.6 0 1 0 11.4 17.4 Z"/>
    <circle class="ko" cx="32" cy="13" r="2.6"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M21.3 26 A2.7 2.7 0 0 1 26.7 26 L26.7 44.4 A2.7 2.7 0 0 1 21.3 44.4 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M10 6 H38 A4 4 0 0 1 42 10 V25 A4 4 0 0 1 38 29 H10 A4 4 0 0 1 6 25 V10 A4 4 0 0 1 10 6 Z"/>
    <path d="M29 21.4 L36 21.4"/>
    <path class="s lt" d="M11.4 17.4 A5.6 5.6 0 1 0 22.6 17.4 A5.6 5.6 0 1 0 11.4 17.4 Z"/>
    <circle class="dot" cx="32" cy="13" r="2.21"/>
    </g>`,
  pen: { 0: "M24 24.8 L24 45.6", 1: [35.6, 7.4] },
  parts: { pole: null, box: null },
  motion: [
    { verb: "pop", part: "box", scale: 1.08, sfx: "shutter" },
  ],
};
