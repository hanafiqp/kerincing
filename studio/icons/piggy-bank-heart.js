// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "piggy-bank-heart", label: "Piggy bank heart", group: "Work & school", story: "Pig rattles, heart beats", color: "#FF7EB6", accent: "#FFC83D",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 5: [1.4, 6.4] },
  parts: { base: null, coin: "base", pig: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "coin", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
