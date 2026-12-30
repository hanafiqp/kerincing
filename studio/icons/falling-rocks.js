// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "falling-rocks", label: "Falling rocks", group: "Signs & safety", story: "Watch your head", color: "#FFBE2E",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#FFBE2E"/>
    <path d="M15 24 L19.6 31 L26 34 L30 38.4 L13 38.4" fill="none" stroke="#26315C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="27" cy="18.6" r="3" fill="#26315C"/>
    <circle cx="32" cy="27" r="2.4" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="ko" d="M14.9 24.07 Q13.65 24.89 14.47 26.14 L18.06 31.6 Q18.5 32.27 19.22 32.61 L24.29 34.99 Q25.02 35.33 25.56 35.92 L25.8 36.19 Q26.34 36.78 25.54 36.78 L14.5 36.78 Q13 36.78 13 38.28 L13 38.52 Q13 40.02 14.5 40.02 L32.86 40.02 Q33.66 40.02 33.12 39.43 L27.52 33.26 Q26.98 32.67 26.26 32.33 L21.43 30.07 Q20.7 29.73 20.26 29.06 L17.18 24.36 Q16.35 23.11 15.1 23.93 Z"/>
    <circle class="ko" cx="27" cy="18.6" r="3"/>
    <circle class="ko" cx="32" cy="27" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M15 24 L19.6 31 L26 34 L30 38.4 L13 38.4"/>
    <circle class="dot" cx="27" cy="18.6" r="2.55"/>
    <circle class="dot" cx="32" cy="27" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 2.4], hold: 50, sfx: "crunch" },
  ],
};
