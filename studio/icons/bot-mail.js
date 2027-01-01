// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bot-mail", label: "Bot mail", group: "Device states", story: "Robot nods, letter hops", color: "#2FA8F0", accent: "#FFC83D",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="bot">
    <path class="sh" d="M22 6 A2 2 0 0 1 26 6 L26 13 A2 2 0 0 1 22 13 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M22 6 A2 2 0 0 1 26 6 L26 13 A2 2 0 0 1 22 13 Z" fill="#2FA8F0"/>
    <path class="sh" d="M20 6.4 A4 4 0 1 0 28 6.4 A4 4 0 1 0 20 6.4 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M20 6.4 A4 4 0 1 0 28 6.4 A4 4 0 1 0 20 6.4 Z" fill="#2FA8F0"/>
    <path class="sh" d="M5.8 21 H6.8 A4 4 0 0 1 10.8 25 V30 A4 4 0 0 1 6.8 34 H5.8 A4 4 0 0 1 1.8 30 V25 A4 4 0 0 1 5.8 21 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M5.8 21 H6.8 A4 4 0 0 1 10.8 25 V30 A4 4 0 0 1 6.8 34 H5.8 A4 4 0 0 1 1.8 30 V25 A4 4 0 0 1 5.8 21 Z" fill="#2FA8F0"/>
    <path class="sh" d="M41.2 21 H42.2 A4 4 0 0 1 46.2 25 V30 A4 4 0 0 1 42.2 34 H41.2 A4 4 0 0 1 37.2 30 V25 A4 4 0 0 1 41.2 21 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M41.2 21 H42.2 A4 4 0 0 1 46.2 25 V30 A4 4 0 0 1 42.2 34 H41.2 A4 4 0 0 1 37.2 30 V25 A4 4 0 0 1 41.2 21 Z" fill="#2FA8F0"/>
    <path class="sh" d="M15 12 H33 A9 9 0 0 1 42 21 V34 A9 9 0 0 1 33 43 H15 A9 9 0 0 1 6 34 V21 A9 9 0 0 1 15 12 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M15 12 H33 A9 9 0 0 1 42 21 V34 A9 9 0 0 1 33 43 H15 A9 9 0 0 1 6 34 V21 A9 9 0 0 1 15 12 Z" fill="#2FA8F0"/>
    <path d="M13.1 25 A3.7 3.7 0 1 0 20.5 25 A3.7 3.7 0 1 0 13.1 25 Z" fill="#d1ecfc"/>
    <path d="M27.5 25 A3.7 3.7 0 1 0 34.9 25 A3.7 3.7 0 1 0 27.5 25 Z" fill="#d1ecfc"/>
    <path d="M18 36.9 A1.9 1.9 0 0 1 18 33.1 L30 33.1 A1.9 1.9 0 0 1 30 36.9 Z" fill="#d1ecfc"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="bot">
    <path class="gap" d="M22 6 A2 2 0 0 1 26 6 L26 13 A2 2 0 0 1 22 13 Z"/>
    <path d="M22 6 A2 2 0 0 1 26 6 L26 13 A2 2 0 0 1 22 13 Z"/>
    <path class="gap" d="M20 6.4 A4 4 0 1 0 28 6.4 A4 4 0 1 0 20 6.4 Z"/>
    <path d="M20 6.4 A4 4 0 1 0 28 6.4 A4 4 0 1 0 20 6.4 Z"/>
    <path class="gap" d="M5.8 21 H6.8 A4 4 0 0 1 10.8 25 V30 A4 4 0 0 1 6.8 34 H5.8 A4 4 0 0 1 1.8 30 V25 A4 4 0 0 1 5.8 21 Z"/>
    <path d="M5.8 21 H6.8 A4 4 0 0 1 10.8 25 V30 A4 4 0 0 1 6.8 34 H5.8 A4 4 0 0 1 1.8 30 V25 A4 4 0 0 1 5.8 21 Z"/>
    <path class="gap" d="M41.2 21 H42.2 A4 4 0 0 1 46.2 25 V30 A4 4 0 0 1 42.2 34 H41.2 A4 4 0 0 1 37.2 30 V25 A4 4 0 0 1 41.2 21 Z"/>
    <path d="M41.2 21 H42.2 A4 4 0 0 1 46.2 25 V30 A4 4 0 0 1 42.2 34 H41.2 A4 4 0 0 1 37.2 30 V25 A4 4 0 0 1 41.2 21 Z"/>
    <path class="gap" d="M15 12 H33 A9 9 0 0 1 42 21 V34 A9 9 0 0 1 33 43 H15 A9 9 0 0 1 6 34 V21 A9 9 0 0 1 15 12 Z"/>
    <path d="M15 12 H33 A9 9 0 0 1 42 21 V34 A9 9 0 0 1 33 43 H15 A9 9 0 0 1 6 34 V21 A9 9 0 0 1 15 12 Z"/>
    <path class="ko" d="M13.1 25 A3.7 3.7 0 1 0 20.5 25 A3.7 3.7 0 1 0 13.1 25 Z"/>
    <path class="ko" d="M27.5 25 A3.7 3.7 0 1 0 34.9 25 A3.7 3.7 0 1 0 27.5 25 Z"/>
    <path class="ko" d="M18 36.9 A1.9 1.9 0 0 1 18 33.1 L30 33.1 A1.9 1.9 0 0 1 30 36.9 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z M38.5 33.2 Q37.96 32.48 37.24 33.03 L35.92 34.03 Q35.6 34.27 35.28 34.03 L33.96 33.03 Q33.24 32.48 32.7 33.2 L32.7 33.2 Q32.16 33.92 32.87 34.46 L35.28 36.29 Q35.6 36.53 35.92 36.29 L38.33 34.46 Q39.04 33.92 38.5 33.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="bot">
    <path class="s" d="M22 6 A2 2 0 0 1 26 6 L26 13 A2 2 0 0 1 22 13 Z"/>
    <path class="s" d="M20 6.4 A4 4 0 1 0 28 6.4 A4 4 0 1 0 20 6.4 Z"/>
    <path class="s" d="M5.8 21 H6.8 A4 4 0 0 1 10.8 25 V30 A4 4 0 0 1 6.8 34 H5.8 A4 4 0 0 1 1.8 30 V25 A4 4 0 0 1 5.8 21 Z"/>
    <path class="s" d="M41.2 21 H42.2 A4 4 0 0 1 46.2 25 V30 A4 4 0 0 1 42.2 34 H41.2 A4 4 0 0 1 37.2 30 V25 A4 4 0 0 1 41.2 21 Z"/>
    <path class="s" d="M15 12 H33 A9 9 0 0 1 42 21 V34 A9 9 0 0 1 33 43 H15 A9 9 0 0 1 6 34 V21 A9 9 0 0 1 15 12 Z"/>
    <path class="s lt" d="M13.1 25 A3.7 3.7 0 1 0 20.5 25 A3.7 3.7 0 1 0 13.1 25 Z"/>
    <path class="s lt" d="M27.5 25 A3.7 3.7 0 1 0 34.9 25 A3.7 3.7 0 1 0 27.5 25 Z"/>
    <path class="s lt" d="M18 36.9 A1.9 1.9 0 0 1 18 33.1 L30 33.1 A1.9 1.9 0 0 1 30 36.9 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.3 31.2 H38.9 A1.2 1.2 0 0 1 40.1 32.4 V36.8 A1.2 1.2 0 0 1 38.9 38 H32.3 A1.2 1.2 0 0 1 31.1 36.8 V32.4 A1.2 1.2 0 0 1 32.3 31.2 Z"/>
    <path d="M32.7 33.2 L35.6 35.4 L38.5 33.2"/>
    </g>`,
  pen: { 0: "M24 5.5 L24 13.5", 4: [18.2, 7.4], 7: "M17.6 35 L30.4 35" },
  parts: { base: null, bot: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
