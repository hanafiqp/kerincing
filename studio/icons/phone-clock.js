// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-clock", label: "Phone clock", group: "Calls & calendar", story: "Handset rattles, hands tick", color: "#22C55E", accent: "#B98CFF",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 13 A9 9 0 1 0 44.6 13 A9 9 0 1 0 26.6 13 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 13 A9 9 0 1 0 44.6 13 A9 9 0 1 0 26.6 13 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 13 A1.1 1.1 0 0 1 34.5 13 L34.5 8.32 A1.1 1.1 0 0 1 36.7 8.32 Z" fill="#fff"/>
    <path d="M35.09 13.97 A1.1 1.1 0 0 1 36.11 12.03 L39.53 13.83 A1.1 1.1 0 0 1 38.51 15.77 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 13 A9 9 0 1 0 44.6 13 A9 9 0 1 0 26.6 13 Z"/>
    <path d="M26.6 13 A9 9 0 1 0 44.6 13 A9 9 0 1 0 26.6 13 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 13 A1.3 1.3 0 0 1 34.3 13 L34.3 8.32 A1.3 1.3 0 0 1 36.9 8.32 Z"/>
    <path class="ko" d="M34.99 14.15 A1.3 1.3 0 0 1 36.21 11.85 L39.63 13.65 A1.3 1.3 0 0 1 38.41 15.95 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="13" r="9"/>
    <g data-part="hands">
    <path d="M35.6 8.32 V13 L39.02 14.8"/>
    </g>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "spin", part: "hands", pivot: [35.6, 13], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
