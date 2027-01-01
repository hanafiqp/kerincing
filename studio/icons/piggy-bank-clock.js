// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "piggy-bank-clock", label: "Piggy bank clock", group: "Money states", story: "Pig jingles, hands tick", color: "#FF7EB6", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 5: [1.4, 6.4], 9: [3.2, 6.2] },
  parts: { base: null, coin: "base", pig: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
