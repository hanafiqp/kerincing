// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-mars", label: "Planet mars", group: "Space", story: "Dust blows over the red ground", color: "#E8623C",
  body: "stone", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#b04e39" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#E8623C"/>
    <path d="M22 13 L29 15.4 L34 14.4 M11 29 L18 31.4 L23 29.6" fill="none" stroke="#A83A1E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="19" r="3" fill="#A83A1E"/>
    <circle cx="32" cy="30" r="3.6" fill="#A83A1E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path class="ko" d="M21.96 13.11 Q21.47 14.53 22.89 15.02 L28.13 16.81 Q28.89 17.07 29.67 16.92 L32.85 16.28 Q34.32 15.99 34.02 14.52 L33.98 14.28 Q33.68 12.81 32.21 13.11 L29.9 13.57 Q29.11 13.73 28.35 13.47 L23.94 11.95 Q22.53 11.47 22.04 12.89 Z"/>
    <path class="ko" d="M10.96 29.11 Q10.47 30.53 11.89 31.02 L17.26 32.86 Q18.01 33.12 18.77 32.85 L22.14 31.63 Q23.55 31.12 23.04 29.71 L22.96 29.49 Q22.45 28.08 21.04 28.58 L18.74 29.41 Q17.99 29.68 17.23 29.42 L12.94 27.95 Q11.53 27.47 11.04 28.89 Z"/>
    <circle class="ko" cx="16" cy="19" r="3"/>
    <circle class="ko" cx="32" cy="30" r="3.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M22 13 L29 15.4 L34 14.4 M11 29 L18 31.4 L23 29.6"/>
    <circle class="dot" cx="16" cy="19" r="2.55"/>
    <circle class="dot" cx="32" cy="30" r="3.06"/>
    </g>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
