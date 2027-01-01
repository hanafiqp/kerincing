// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "piggy-bank-warning", label: "Piggy bank warning", group: "Money states", story: "Pig jingles, warning wobbles", color: "#FF7EB6", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 5: [1.4, 6.4] },
  parts: { base: null, coin: "base", pig: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
