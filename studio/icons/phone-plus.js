// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-plus", label: "Phone plus", group: "Communication", story: "Handset rattles, plus spins in", color: "#22C55E", accent: "#5B7CFF",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#5B7CFF"/>
    <path d="M31.7 14.45 A1.45 1.45 0 0 1 31.7 11.55 L39.5 11.55 A1.45 1.45 0 0 1 39.5 14.45 Z" fill="#fff"/>
    <path d="M34.15 9.1 A1.45 1.45 0 0 1 37.05 9.1 L37.05 16.9 A1.45 1.45 0 0 1 34.15 16.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path class="ko" d="M31.7 14.45 A1.45 1.45 0 0 1 31.7 11.55 L39.5 11.55 A1.45 1.45 0 0 1 39.5 14.45 Z"/>
    <path class="ko" d="M34.15 9.1 A1.45 1.45 0 0 1 37.05 9.1 L37.05 16.9 A1.45 1.45 0 0 1 34.15 16.9 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="13" r="8.7"/>
    <path d="M31.7 13 L39.5 13 M35.6 9.1 L35.6 16.9"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "spin", part: "mark", pivot: [35.6, 13], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
