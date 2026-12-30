// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crown-queen", label: "Crown queen", group: "Tales & fantasy", story: "Pearls catch the light", color: "#FF5C93", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["crown"], back: ["pearls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pearls">
    <path class="sh" d="M2.6 17 A3.4 3.4 0 1 0 9.4 17 A3.4 3.4 0 1 0 2.6 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M2.6 17 A3.4 3.4 0 1 0 9.4 17 A3.4 3.4 0 1 0 2.6 17 Z" fill="#FFBE2E"/>
    <path class="sh" d="M11.6 9.4 A3.4 3.4 0 1 0 18.4 9.4 A3.4 3.4 0 1 0 11.6 9.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.6 9.4 A3.4 3.4 0 1 0 18.4 9.4 A3.4 3.4 0 1 0 11.6 9.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29.6 9.4 A3.4 3.4 0 1 0 36.4 9.4 A3.4 3.4 0 1 0 29.6 9.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29.6 9.4 A3.4 3.4 0 1 0 36.4 9.4 A3.4 3.4 0 1 0 29.6 9.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M38.6 17 A3.4 3.4 0 1 0 45.4 17 A3.4 3.4 0 1 0 38.6 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.6 17 A3.4 3.4 0 1 0 45.4 17 A3.4 3.4 0 1 0 38.6 17 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="crown">
    <path class="sh" d="M7 19 L13 25 L16 12 L22 22 L24 10 L26 22 L32 12 L35 25 L41 19 L37 41 H11 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7 19 L13 25 L16 12 L22 22 L24 10 L26 22 L32 12 L35 25 L41 19 L37 41 H11 Z" fill="#FF5C93"/>
    <circle cx="24" cy="33" r="2.8" fill="#fff"/>
    <circle cx="16.6" cy="33.4" r="1.8" fill="#fff"/>
    <circle cx="31.4" cy="33.4" r="1.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pearls">
    <path class="gap" d="M2.6 17 A3.4 3.4 0 1 0 9.4 17 A3.4 3.4 0 1 0 2.6 17 Z"/>
    <path d="M2.6 17 A3.4 3.4 0 1 0 9.4 17 A3.4 3.4 0 1 0 2.6 17 Z"/>
    <path class="gap" d="M11.6 9.4 A3.4 3.4 0 1 0 18.4 9.4 A3.4 3.4 0 1 0 11.6 9.4 Z"/>
    <path d="M11.6 9.4 A3.4 3.4 0 1 0 18.4 9.4 A3.4 3.4 0 1 0 11.6 9.4 Z"/>
    <path class="gap" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    <path d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    <path class="gap" d="M29.6 9.4 A3.4 3.4 0 1 0 36.4 9.4 A3.4 3.4 0 1 0 29.6 9.4 Z"/>
    <path d="M29.6 9.4 A3.4 3.4 0 1 0 36.4 9.4 A3.4 3.4 0 1 0 29.6 9.4 Z"/>
    <path class="gap" d="M38.6 17 A3.4 3.4 0 1 0 45.4 17 A3.4 3.4 0 1 0 38.6 17 Z"/>
    <path d="M38.6 17 A3.4 3.4 0 1 0 45.4 17 A3.4 3.4 0 1 0 38.6 17 Z"/>
    </g>
    <g data-part="crown">
    <path class="gap" d="M7 19 L13 25 L16 12 L22 22 L24 10 L26 22 L32 12 L35 25 L41 19 L37 41 H11 Z"/>
    <path d="M7 19 L13 25 L16 12 L22 22 L24 10 L26 22 L32 12 L35 25 L41 19 L37 41 H11 Z"/>
    <circle class="ko" cx="24" cy="33" r="2.8"/>
    <circle class="ko" cx="16.6" cy="33.4" r="1.8"/>
    <circle class="ko" cx="31.4" cy="33.4" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pearls">
    <path class="s ac" d="M2.6 17 A3.4 3.4 0 1 0 9.4 17 A3.4 3.4 0 1 0 2.6 17 Z"/>
    <path class="s ac" d="M11.6 9.4 A3.4 3.4 0 1 0 18.4 9.4 A3.4 3.4 0 1 0 11.6 9.4 Z"/>
    <path class="s ac" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    <path class="s ac" d="M29.6 9.4 A3.4 3.4 0 1 0 36.4 9.4 A3.4 3.4 0 1 0 29.6 9.4 Z"/>
    <path class="s ac" d="M38.6 17 A3.4 3.4 0 1 0 45.4 17 A3.4 3.4 0 1 0 38.6 17 Z"/>
    </g>
    <g data-part="crown">
    <path class="s" d="M7 19 L13 25 L16 12 L22 22 L24 10 L26 22 L32 12 L35 25 L41 19 L37 41 H11 Z"/>
    <circle class="dot" cx="24" cy="33" r="2.38"/>
    <circle class="dot" cx="16.6" cy="33.4" r="1.53"/>
    <circle class="dot" cx="31.4" cy="33.4" r="1.53"/>
    </g>
    </g>`,
  pen: { 5: [99.2, 7.4] },
  parts: { all: null, pearls: "all", crown: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "jingle" },
  ],
};
