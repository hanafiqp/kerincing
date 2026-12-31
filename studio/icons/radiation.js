// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "radiation", label: "Radiation", group: "Play & wonders", story: "Keep your distance", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20 6 A4.6 4.6 0 0 1 28 6 L44.4 36 A4.6 4.6 0 0 1 40.4 43 H7.6 A4.6 4.6 0 0 1 3.6 36 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 6 A4.6 4.6 0 0 1 28 6 L44.4 36 A4.6 4.6 0 0 1 40.4 43 H7.6 A4.6 4.6 0 0 1 3.6 36 Z" fill="#FFBE2E"/>
    <path d="M21.2 29 A2.8 2.8 0 1 0 26.8 29 A2.8 2.8 0 1 0 21.2 29 Z" fill="#26315C"/>
    <path d="M22 24.6 L18.6 18.4 A12 12 0 0 1 29.4 18.4 L26 24.6 A5 5 0 0 0 22 24.6 Z" fill="#26315C"/>
    <path d="M19 29 L11.6 29 A12 12 0 0 0 17.4 39 L21.2 33 A5 5 0 0 1 19 29 Z" fill="#26315C"/>
    <path d="M29 29 L36.4 29 A12 12 0 0 1 30.6 39 L26.8 33 A5 5 0 0 0 29 29 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20 6 A4.6 4.6 0 0 1 28 6 L44.4 36 A4.6 4.6 0 0 1 40.4 43 H7.6 A4.6 4.6 0 0 1 3.6 36 Z"/>
    <path d="M20 6 A4.6 4.6 0 0 1 28 6 L44.4 36 A4.6 4.6 0 0 1 40.4 43 H7.6 A4.6 4.6 0 0 1 3.6 36 Z"/>
    <path class="ko" d="M21.2 29 A2.8 2.8 0 1 0 26.8 29 A2.8 2.8 0 1 0 21.2 29 Z"/>
    <path class="ko" d="M22 24.6 L18.6 18.4 A12 12 0 0 1 29.4 18.4 L26 24.6 A5 5 0 0 0 22 24.6 Z"/>
    <path class="ko" d="M19 29 L11.6 29 A12 12 0 0 0 17.4 39 L21.2 33 A5 5 0 0 1 19 29 Z"/>
    <path class="ko" d="M29 29 L36.4 29 A12 12 0 0 1 30.6 39 L26.8 33 A5 5 0 0 0 29 29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20 6 A4.6 4.6 0 0 1 28 6 L44.4 36 A4.6 4.6 0 0 1 40.4 43 H7.6 A4.6 4.6 0 0 1 3.6 36 Z"/>
    <path class="s lt" d="M21.2 29 A2.8 2.8 0 1 0 26.8 29 A2.8 2.8 0 1 0 21.2 29 Z"/>
    <path class="s lt" d="M22 24.6 L18.6 18.4 A12 12 0 0 1 29.4 18.4 L26 24.6 A5 5 0 0 0 22 24.6 Z"/>
    <path class="s lt" d="M19 29 L11.6 29 A12 12 0 0 0 17.4 39 L21.2 33 A5 5 0 0 1 19 29 Z"/>
    <path class="s lt" d="M29 29 L36.4 29 A12 12 0 0 1 30.6 39 L26.8 33 A5 5 0 0 0 29 29 Z"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "alert" },
  ],
};
