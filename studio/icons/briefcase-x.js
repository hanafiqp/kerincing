// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "briefcase-x", label: "Briefcase x", group: "Basic shopping", story: "Case swings, x shakes no", color: "#B9743F", accent: "#FF5263",
  body: "leather", size: 1.2,
  glass: { front: ["mark"], back: ["case"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z" fill="#8d5b3b" transform="translate(0 1.6)"/>
    <path d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z" fill="#B9743F"/>
    <path class="sh" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z" fill="#8d5b3b" transform="translate(0 1.6)"/>
    <path d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z" fill="#B9743F"/>
    <path d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z" fill="#f0e0d5"/>
    <path d="M4 25 H19 M29 25 H44" stroke="#6E4120" stroke-width="2" fill="none"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path class="gap" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path class="gap" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path class="ko" d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z"/>
    <path class="ko" d="M5 26.2 A1.2 1.2 0 0 1 5 23.8 L17 23.8 A1.2 1.2 0 0 1 17 26.2 Z"/>
    <path class="ko" d="M31 26.2 A1.2 1.2 0 0 1 31 23.8 L43 23.8 A1.2 1.2 0 0 1 43 26.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s" d="M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z"/>
    <path class="s" d="M8.6 12.6 H39.4 A5 5 0 0 1 44.4 17.6 V36.6 A5 5 0 0 1 39.4 41.6 H8.6 A5 5 0 0 1 3.6 36.6 V17.6 A5 5 0 0 1 8.6 12.6 Z"/>
    <path class="s lt" d="M22.2 23 H25.8 A2.6 2.6 0 0 1 28.4 25.6 V28 A2.6 2.6 0 0 1 25.8 30.6 H22.2 A2.6 2.6 0 0 1 19.6 28 V25.6 A2.6 2.6 0 0 1 22.2 23 Z"/>
    <path d="M4 25 H19 M29 25 H44"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M17.2 13.72 L17.23 10.86 Q17.23 10.03 17.5 9.25 Q17.78 8.47 18.37 7.9 L18.5 7.78 Q19.23 7.08 20.2 6.86 L20.27 6.84 Q21.31 6.6 22.38 6.6 L26.07 6.61 Q27.17 6.61 28.21 7 Q29.24 7.38 29.86 8.29 L29.95 8.43 Q30.66 9.48 30.7 10.75 L30.81 13.77", 1: [29, 7.4] },
  parts: { case: null, mark: null },
  motion: [
    { verb: "ring", part: "case", pivot: [24, 6], amp: 6, cycles: 1, tone: "none", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
