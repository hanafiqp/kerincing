// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "key-home", label: "Key home", group: "Locks & keys", story: "Key jingles, house hops", color: "#F97316", accent: "#5B7CFF", accent2: "#C3CEDB",
  body: "metal", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="key">
    <g data-part="turn">
    <path class="sh" d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z" fill="#8F9DB0" transform="translate(0 1.2)"/>
    <path d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z" fill="#C3CEDB"/>
    <rect class="dt" x="22" y="22.4" width="16" height="1.8" rx=".9" fill="#8F9DB0"/>
    <path class="sh" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#C9560A" transform="translate(0 1.6)"/>
    <path d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#F97316"/>
    <circle cx="9.5" cy="24" r="2.6" fill="#C9560A"/>
    <rect class="hl" x="12.5" y="15.5" width="4" height="1.6" rx=".8" fill="#fff" opacity=".4"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M34.91 30.48 Q35.6 29.9 36.29 30.48 L39.92 33.58 Q40.3 33.9 39.83 34.06 L39.29 34.24 Q39.1 34.3 39.1 34.5 L39.1 37.6 Q39.1 38.6 38.1 38.6 L33.1 38.6 Q32.1 38.6 32.1 37.6 L32.1 34.5 Q32.1 34.3 31.91 34.24 L31.37 34.06 Q30.9 33.9 31.28 33.58 Z M34.55 38.6 Q34.55 38.6 34.55 38.6 L36.65 38.6 Q36.65 38.6 36.65 38.6 L36.65 36.3 Q36.65 35.5 35.85 35.5 L35.35 35.5 Q34.55 35.5 34.55 36.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="key">
    <g data-part="turn">
    <path d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z"/>
    <path class="gap" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <path d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <circle class="ko" cx="9.5" cy="24" r="2.6"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.91 30.48 Q35.6 29.9 36.29 30.48 L39.92 33.58 Q40.3 33.9 39.83 34.06 L39.29 34.24 Q39.1 34.3 39.1 34.5 L39.1 37.6 Q39.1 38.6 38.1 38.6 L33.1 38.6 Q32.1 38.6 32.1 37.6 L32.1 34.5 Q32.1 34.3 31.91 34.24 L31.37 34.06 Q30.9 33.9 31.28 33.58 Z M34.55 38.6 Q34.55 38.6 34.55 38.6 L36.65 38.6 Q36.65 38.6 36.65 38.6 L36.65 36.3 Q36.65 35.5 35.85 35.5 L35.35 35.5 Q34.55 35.5 34.55 36.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="key">
    <g data-part="turn">
    <path class="s a2" d="M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z"/>
    <path class="dt" d="M23 23.3 H37"/>
    <path class="s" d="M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <circle class="dot" cx="9.5" cy="24" r="2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M34.91 30.48 Q35.6 29.9 36.29 30.48 L39.92 33.58 Q40.3 33.9 39.83 34.06 L39.29 34.24 Q39.1 34.3 39.1 34.5 L39.1 37.6 Q39.1 38.6 38.1 38.6 L33.1 38.6 Q32.1 38.6 32.1 37.6 L32.1 34.5 Q32.1 34.3 31.91 34.24 L31.37 34.06 Q30.9 33.9 31.28 33.58 Z"/>
    <path class="s" d="M34.55 38.6 Q34.55 38.6 34.55 38.6 L36.65 38.6 Q36.65 38.6 36.65 38.6 L36.65 36.3 Q36.65 35.5 35.85 35.5 L35.35 35.5 Q34.55 35.5 34.55 36.3 Z"/>
    </g>`,
  pen: { 0: "M19.3 23.25 L21.57 23.25 L29.89 23.25 L31.08 23.25 L38.81 23.25 L42.53 23.25", 2: [2, 6.2], 4: [46.4, 6.2] },
  parts: { base: null, key: "base", turn: "key", mark: null },
  motion: [
    { verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
