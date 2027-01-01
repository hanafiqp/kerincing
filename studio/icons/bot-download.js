// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bot-download", label: "Bot download", group: "Device states", story: "Robot nods, arrow drops in", color: "#2FA8F0", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: "M24 5.5 L24 13.5", 4: [18.2, 7.4], 7: "M17.6 35 L30.4 35" },
  parts: { base: null, bot: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
