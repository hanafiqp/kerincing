// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barcode-label", label: "Barcode label", group: "Gear & gadgets", story: "Beep, next", color: "#5B6BB5", accent: "#FFBE2E",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="label">
    <path class="sh" d="M4 15 A5 5 0 0 1 9 10 H33 L45 24 L33 38 H9 A5 5 0 0 1 4 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 15 A5 5 0 0 1 9 10 H33 L45 24 L33 38 H9 A5 5 0 0 1 4 33 Z" fill="#FFBE2E"/>
    <path d="M11 17 L11 31 M17 17 L17 31 M22 17 L22 31 M28 17 L28 31" fill="none" stroke="#26315C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="36.4" cy="24" r="2.2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="label">
    <path class="gap" d="M4 15 A5 5 0 0 1 9 10 H33 L45 24 L33 38 H9 A5 5 0 0 1 4 33 Z"/>
    <path d="M4 15 A5 5 0 0 1 9 10 H33 L45 24 L33 38 H9 A5 5 0 0 1 4 33 Z"/>
    <path class="ko" d="M10.88 17 Q9.38 17 9.38 18.5 L9.38 29.5 Q9.38 31 10.88 31 L11.12 31 Q12.62 31 12.62 29.5 L12.62 18.5 Q12.62 17 11.12 17 Z"/>
    <path class="ko" d="M16.88 17 Q15.38 17 15.38 18.5 L15.38 29.5 Q15.38 31 16.88 31 L17.12 31 Q18.62 31 18.62 29.5 L18.62 18.5 Q18.62 17 17.12 17 Z"/>
    <path class="ko" d="M21.88 17 Q20.38 17 20.38 18.5 L20.38 29.5 Q20.38 31 21.88 31 L22.12 31 Q23.62 31 23.62 29.5 L23.62 18.5 Q23.62 17 22.12 17 Z"/>
    <path class="ko" d="M27.88 17 Q26.38 17 26.38 18.5 L26.38 29.5 Q26.38 31 27.88 31 L28.12 31 Q29.62 31 29.62 29.5 L29.62 18.5 Q29.62 17 28.12 17 Z"/>
    <circle class="ko" cx="36.4" cy="24" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="label">
    <path class="s ac" d="M4 15 A5 5 0 0 1 9 10 H33 L45 24 L33 38 H9 A5 5 0 0 1 4 33 Z"/>
    <path d="M11 17 L11 31 M17 17 L17 31 M22 17 L22 31 M28 17 L28 31"/>
    <circle class="dot" cx="36.4" cy="24" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { all: null, label: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "beep" },
  ],
};
