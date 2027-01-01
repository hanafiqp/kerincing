// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gauge-clock", label: "Gauge clock", group: "Chart actions", story: "Needle swings, hands tick", color: "#FF5F57", accent: "#B98CFF", accent2: "#FFC83D",
  body: "metal", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z" fill="#D13C35" transform="translate(0 2)"/>
    <path d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z" fill="#FF5F57"/>
    <path d="M9.5 30 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H11.5 A2 2 0 0 1 9.5 30.5 Z" fill="#FFF3E6"/>
    <path d="M34.25 19.75 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H33 V30 A9 9 0 0 0 30.4 23.6 Z" fill="#FFC83D"/>
    <path class="dt" d="M13 27.5 H15.5 M17 20.5 L18.6 22.3 M24 18.5 V20.8" fill="none" stroke="#D13C35" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="needle">
    <path d="M21.70 28.78 L28.59 18.39 A1.4 1.4 0 0 1 31.06 19.71 L26.30 31.22 Z" fill="#3A4A7A"/>
    <circle cx="24" cy="30" r="3.8" fill="#3A4A7A"/>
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
    <path d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z"/>
    <path class="ko" d="M7.2 30 A16.8 16.8 0 0 1 40.8 30 A1.35 1.35 0 0 1 38.1 30 A14.1 14.1 0 0 0 9.9 30 A1.35 1.35 0 0 1 7.2 30 Z"/>
    <g data-part="needle">
    <path class="ko" d="M21.88 28.87 L27.55 20.56 A1.3 1.3 0 0 1 29.84 21.78 L26.12 31.13 Z"/>
    <circle class="ko" cx="24" cy="30" r="3.8"/>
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
    <path class="s" d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z"/>
    <path class="s lt" d="M9.5 30 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H11.5 A2 2 0 0 1 9.5 30.5 Z"/>
    <path class="s a2" d="M34.25 19.75 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H33 V30 A9 9 0 0 0 30.4 23.6 Z"/>
    <g data-part="needle">
    <path class="s" d="M21.70 28.78 L28.59 18.39 A1.4 1.4 0 0 1 31.06 19.71 L26.30 31.22 Z"/>
    <circle class="s" cx="24" cy="30" r="3.8"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [44.6, 7.4], 1: [15.2, 6.2], 2: "M32.86 21.97 L33.99 24.08 Q35.12 26.18 35.51 28.54 L35.96 31.3" },
  parts: { base: null, needle: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
