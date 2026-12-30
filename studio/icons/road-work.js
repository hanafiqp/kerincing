// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-work", label: "Road work", group: "Signs & safety", story: "Digging ahead", color: "#FFBE2E",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#FFBE2E"/>
    <path d="M22 23 L25 30 L20 38 M22 23 L28.6 26 L33 36 M25 30 L28 38" fill="none" stroke="#26315C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="23" cy="16.6" r="2.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="ko" d="M21.89 23.05 Q20.51 23.64 21.1 25.02 L22.86 29.12 Q23.18 29.86 22.75 30.54 L19.42 35.87 Q18.63 37.14 19.9 37.94 L20.1 38.06 Q21.37 38.86 22.17 37.59 L26.4 30.82 Q26.82 30.14 26.51 29.41 L24.08 23.74 Q23.49 22.36 22.11 22.95 Z"/>
    <path class="ko" d="M21.95 23.11 Q21.33 24.47 22.7 25.1 L26.64 26.89 Q27.37 27.22 27.69 27.95 L30.91 35.28 Q31.52 36.65 32.89 36.05 L33.11 35.95 Q34.48 35.35 33.88 33.97 L30.16 25.51 Q29.83 24.78 29.11 24.45 L24.04 22.15 Q22.67 21.53 22.05 22.89 Z"/>
    <path class="ko" d="M24.89 30.04 Q23.48 30.57 24.01 31.97 L25.96 37.16 Q26.48 38.57 27.89 38.04 L28.11 37.96 Q29.52 37.43 28.99 36.03 L27.04 30.84 Q26.52 29.43 25.11 29.96 Z"/>
    <circle class="ko" cx="23" cy="16.6" r="2.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M22 23 L25 30 L20 38 M22 23 L28.6 26 L33 36 M25 30 L28 38"/>
    <circle class="dot" cx="23" cy="16.6" r="2.29"/>
    </g>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.06, sfx: "chop" },
  ],
};
