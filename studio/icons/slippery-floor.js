// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "slippery-floor", label: "Slippery floor", group: "Signs & safety", story: "Careful, it's wet", color: "#FFBE2E",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#FFBE2E"/>
    <path d="M26 23 L20 28 L26.4 32 M26 23 L31.4 27 M13.4 38 L18 36.4 L23 38 L28 36.4 L33 38" fill="none" stroke="#26315C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="27.6" cy="17" r="2.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="ko" d="M25.92 22.91 Q24.96 21.76 23.81 22.72 L17.86 27.68 Q17.24 28.19 17.92 28.61 L24.27 32.58 Q25.54 33.37 26.34 32.1 L26.46 31.9 Q27.26 30.63 25.99 29.83 L23.43 28.24 Q22.76 27.81 23.37 27.3 L25.88 25.2 Q27.04 24.24 26.08 23.09 Z"/>
    <path class="ko" d="M25.93 23.1 Q25.04 24.3 26.24 25.19 L29.23 27.41 Q30.44 28.3 31.33 27.1 L31.47 26.9 Q32.36 25.7 31.16 24.81 L28.17 22.59 Q26.96 21.7 26.07 22.9 Z"/>
    <path class="ko" d="M13.44 38.11 Q13.93 39.53 15.35 39.04 L17.27 38.37 Q18.02 38.11 18.78 38.35 L22.24 39.46 Q23 39.7 23.76 39.46 L27.24 38.34 Q28 38.1 28.76 38.34 L31.08 39.09 Q32.51 39.54 32.96 38.11 L33.04 37.89 Q33.49 36.46 32.07 36 L28.76 34.94 Q28 34.7 27.24 34.94 L23.76 36.06 Q23 36.3 22.24 36.06 L18.74 34.94 Q17.98 34.69 17.22 34.96 L14.28 35.98 Q12.87 36.47 13.36 37.89 Z"/>
    <circle class="ko" cx="27.6" cy="17" r="2.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M26 23 L20 28 L26.4 32 M26 23 L31.4 27 M13.4 38 L18 36.4 L23 38 L28 36.4 L33 38"/>
    <circle class="dot" cx="27.6" cy="17" r="2.29"/>
    </g>
    </g>`,
  pen: { 0: [26.6, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "skate" },
  ],
};
