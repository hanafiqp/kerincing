// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bot-user", label: "Bot user", group: "Calls & robots", story: "Head tilts, face nods", color: "#2FA8F0", accent: "#20C997",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["bot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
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
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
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
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 5.5 L24 13.5", 4: [18.2, 7.4], 7: "M17.6 35 L30.4 35" },
  parts: { bot: null, mark: null, face: "mark" },
  motion: [
    { verb: "ring", part: "bot", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
