// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "piggy-bank-user", label: "Piggy bank user", group: "Money states", story: "Pig jingles, face nods", color: "#FF7EB6", accent: "#20C997",
  body: "ceramic", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="coin">
    <path d="M15 11.5 A5 5 0 1 0 25 11.5 A5 5 0 1 0 15 11.5 Z" fill="#FFC94D"/>
    <rect class="dt" x="19" y="8.5" width="2" height="6" rx="1" fill="#D99A1A"/>
    </g>
    <g data-part="pig">
    <path d="M12 34 H18 V40.5 A2.5 2.5 0 0 1 15.5 43 H14.5 A2.5 2.5 0 0 1 12 40.5 Z M28 34 H34 V40.5 A2.5 2.5 0 0 1 31.5 43 H30.5 A2.5 2.5 0 0 1 28 40.5 Z" fill="#E0559A"/>
    <path d="M27.5 18.5 L30.6 10.6 Q31.4 9 32.8 10.2 L37.5 18 Z" fill="#E0559A"/>
    <path class="dt" d="M7.5 25 C4 25 3.5 21 6 21 C8 21 7.5 24 5 23.5" fill="none" stroke="#E0559A" stroke-width="1.8" stroke-linecap="round"/>
    <path class="sh" d="M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z" fill="#E0559A" transform="translate(0 1.5)"/>
    <path d="M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z" fill="#FF7EB6"/>
    <path d="M39 22 H41 A3 3 0 0 1 44 25 V29 A3 3 0 0 1 41 32 H39 Z" fill="#E0559A"/>
    <circle class="dt" cx="41.2" cy="25.6" r=".9" fill="#FF7EB6"/>
    <circle class="dt" cx="41.2" cy="28.6" r=".9" fill="#FF7EB6"/>
    <rect x="15.5" y="16.6" width="9" height="2.6" rx="1.3" fill="#E0559A"/>
    <circle cx="33.5" cy="23" r="1.7" fill="#3B1D3A"/>
    <rect class="hl" x="12" y="21.5" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="coin">
    <path d="M15 11.5 A5 5 0 1 0 25 11.5 A5 5 0 1 0 15 11.5 Z"/>
    </g>
    <g data-part="pig">
    <path d="M12 34 H18 V40.5 A2.5 2.5 0 0 1 15.5 43 H14.5 A2.5 2.5 0 0 1 12 40.5 Z M28 34 H34 V40.5 A2.5 2.5 0 0 1 31.5 43 H30.5 A2.5 2.5 0 0 1 28 40.5 Z"/>
    <path d="M27.5 18.5 L30.6 10.6 Q31.4 9 32.8 10.2 L37.5 18 Z"/>
    <path class="gap" d="M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z"/>
    <path d="M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z"/>
    <path class="gap" d="M39 22 H41 A3 3 0 0 1 44 25 V29 A3 3 0 0 1 41 32 H39 Z"/>
    <path d="M39 22 H41 A3 3 0 0 1 44 25 V29 A3 3 0 0 1 41 32 H39 Z"/>
    <circle class="ko dt" cx="41.2" cy="25.6" r=".9"/>
    <circle class="ko dt" cx="41.2" cy="28.6" r=".9"/>
    <rect class="ko" x="15.5" y="16.6" width="9" height="2.6" rx="1.3"/>
    <circle class="ko" cx="33.5" cy="23" r="1.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="coin">
    <path class="s lt" d="M15 11.5 A5 5 0 1 0 25 11.5 A5 5 0 1 0 15 11.5 Z"/>
    <path class="dt" d="M20 9.5 V13.5"/>
    </g>
    <g data-part="pig">
    <path class="s" d="M12 34 H18 V40.5 A2.5 2.5 0 0 1 15.5 43 H14.5 A2.5 2.5 0 0 1 12 40.5 Z M28 34 H34 V40.5 A2.5 2.5 0 0 1 31.5 43 H30.5 A2.5 2.5 0 0 1 28 40.5 Z"/>
    <path class="s" d="M27.5 18.5 L30.6 10.6 Q31.4 9 32.8 10.2 L37.5 18 Z"/>
    <path class="dt" d="M7.2 25.5 C4.5 25.5 4 21.5 6.4 21.5"/>
    <path class="s" d="M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z"/>
    <path class="s" d="M39 22 H41 A3 3 0 0 1 44 25 V29 A3 3 0 0 1 41 32 H39 Z"/>
    <path d="M17 18 H23"/>
    <circle class="dot" cx="33.5" cy="23" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 5: [1.4, 6.4] },
  parts: { base: null, coin: "base", pig: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
