// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-share", label: "Book share", group: "Reading & notes", story: "Cover lifts, share spreads", color: "#7C5CFF", accent: "#3F9BFF",
  body: "paper", size: 1.1,
  glass: { front: ["mark"], back: ["pages", "cover"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pages">
    <path class="sh" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#7C5CFF"/>
    <path d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z" fill="#e2dbff"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#7C5CFF"/>
    <path d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z" fill="#e2dbff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pages">
    <path class="gap" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="ko" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="ko" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
    </g>`,
  line: `
    <g data-part="pages">
    <path class="s" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="s lt" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="s lt" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4] },
  parts: { pages: null, cover: null, mark: null },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
