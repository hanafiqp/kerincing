// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "high-voltage", label: "High voltage", group: "Signs & safety", story: "Zaps", color: "#FFBE2E",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sign">
    <path class="sh" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z" fill="#FFBE2E"/>
    <path d="M26.6 13 L17 27.4 H23 L20.8 38.4 L31.6 23.4 H25.4 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sign">
    <path class="gap" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="ko" d="M26.6 13 L17 27.4 H23 L20.8 38.4 L31.6 23.4 H25.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sign">
    <path class="s" d="M20.6 5.4 A3.9 3.9 0 0 1 27.4 5.4 L45 37.4 A3.9 3.9 0 0 1 41.6 43.2 H6.4 A3.9 3.9 0 0 1 3 37.4 Z"/>
    <path class="dot" d="M26.6 13 L17 27.4 H23 L20.8 38.4 L31.6 23.4 H25.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { all: null, sign: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.06, sfx: "zap" },
  ],
};
