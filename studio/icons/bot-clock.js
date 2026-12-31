// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bot-clock", label: "Bot clock", group: "Calls & robots", story: "Head tilts, hands tick", color: "#2FA8F0", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M24 5.5 L24 13.5", 4: [18.2, 7.4], 7: "M17.6 35 L30.4 35" },
  parts: { bot: null, mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "bot", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
