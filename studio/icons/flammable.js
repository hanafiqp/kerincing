// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flammable", label: "Flammable", group: "Signs & safety", story: "Catches fire easily", color: "#FFBE2E",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#FFBE2E"/>
    <path d="M25 13.4 C27 19 32 22 32 29 C32 34.6 28.6 38 24 38 C19.4 38 16 34.6 16 29.4 C16 26 18 24 19.6 22 C20 24.4 21 25.4 22.4 25.4 C23.6 21 22.6 17 25 13.4 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="ko" d="M25 13.4 C27 19 32 22 32 29 C32 34.6 28.6 38 24 38 C19.4 38 16 34.6 16 29.4 C16 26 18 24 19.6 22 C20 24.4 21 25.4 22.4 25.4 C23.6 21 22.6 17 25 13.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="dot" d="M25 13.4 C27 19 32 22 32 29 C32 34.6 28.6 38 24 38 C19.4 38 16 34.6 16 29.4 C16 26 18 24 19.6 22 C20 24.4 21 25.4 22.4 25.4 C23.6 21 22.6 17 25 13.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.06, sfx: "fire" },
  ],
};
