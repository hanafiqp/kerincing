// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-forwarded", label: "Phone forwarded", group: "Calls & calendar", story: "Handset rattles, arrow darts", color: "#22C55E", accent: "#3F9BFF",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#3F9BFF"/>
    <path d="M31.5 13 Q31.5 14.45 32.95 14.45 L37.85 14.45 Q39.3 14.45 39.3 13 L39.3 13 Q39.3 11.55 37.85 11.55 L32.95 11.55 Q31.5 11.55 31.5 13 Z" fill="#fff"/>
    <path d="M36 9.5 Q34.97 10.53 36 11.55 L36.88 12.43 Q37.45 13 36.88 13.57 L36 14.45 Q34.97 15.47 36 16.5 L36 16.5 Q37.03 17.53 38.05 16.5 L40.98 13.57 Q41.55 13 40.98 12.43 L38.05 9.5 Q37.03 8.47 36 9.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.5 13 Q31.5 14.45 32.95 14.45 L37.85 14.45 Q39.3 14.45 39.3 13 L39.3 13 Q39.3 11.55 37.85 11.55 L32.95 11.55 Q31.5 11.55 31.5 13 Z"/>
    <path class="ko" d="M36 9.5 Q34.97 10.53 36 11.55 L36.88 12.43 Q37.45 13 36.88 13.57 L36 14.45 Q34.97 15.47 36 16.5 L36 16.5 Q37.03 17.53 38.05 16.5 L40.98 13.57 Q41.55 13 40.98 12.43 L38.05 9.5 Q37.03 8.47 36 9.5 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="13" r="8.7"/>
    <path d="M31.5 13 L39.3 13 M36 9.5 L39.5 13 L36 16.5"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
