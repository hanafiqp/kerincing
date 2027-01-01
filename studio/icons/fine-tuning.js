// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fine-tuning", label: "Fine tuning", group: "AI & data", story: "A little more to the left", color: "#16B8C4", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["knobs"], back: ["rails"], top: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rails">
    <path class="sh" d="M5 14.2 A2.2 2.2 0 0 1 5 9.8 L43 9.8 A2.2 2.2 0 0 1 43 14.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 14.2 A2.2 2.2 0 0 1 5 9.8 L43 9.8 A2.2 2.2 0 0 1 43 14.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 28.2 A2.2 2.2 0 0 1 5 23.8 L43 23.8 A2.2 2.2 0 0 1 43 28.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 28.2 A2.2 2.2 0 0 1 5 23.8 L43 23.8 A2.2 2.2 0 0 1 43 28.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 42.2 A2.2 2.2 0 0 1 5 37.8 L22 37.8 A2.2 2.2 0 0 1 22 42.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 42.2 A2.2 2.2 0 0 1 5 37.8 L22 37.8 A2.2 2.2 0 0 1 22 42.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="knobs">
    <path class="sh" d="M9 12 A6 6 0 1 0 21 12 A6 6 0 1 0 9 12 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 12 A6 6 0 1 0 21 12 A6 6 0 1 0 9 12 Z" fill="#16B8C4"/>
    <path class="sh" d="M25 26 A6 6 0 1 0 37 26 A6 6 0 1 0 25 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M25 26 A6 6 0 1 0 37 26 A6 6 0 1 0 25 26 Z" fill="#16B8C4"/>
    <path class="sh" d="M8 40 A5 5 0 1 0 18 40 A5 5 0 1 0 8 40 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 40 A5 5 0 1 0 18 40 A5 5 0 1 0 8 40 Z" fill="#16B8C4"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M37 29.6 C38.344 35.48 39.52 36.656 45.4 38 C39.52 39.344 38.344 40.52 37 46.4 C35.656 40.52 34.48 39.344 28.6 38 C34.48 36.656 35.656 35.48 37 29.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37 29.6 C38.344 35.48 39.52 36.656 45.4 38 C39.52 39.344 38.344 40.52 37 46.4 C35.656 40.52 34.48 39.344 28.6 38 C34.48 36.656 35.656 35.48 37 29.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rails">
    <path class="gap" d="M5 14.2 A2.2 2.2 0 0 1 5 9.8 L43 9.8 A2.2 2.2 0 0 1 43 14.2 Z"/>
    <path d="M5 14.2 A2.2 2.2 0 0 1 5 9.8 L43 9.8 A2.2 2.2 0 0 1 43 14.2 Z"/>
    <path class="gap" d="M5 28.2 A2.2 2.2 0 0 1 5 23.8 L43 23.8 A2.2 2.2 0 0 1 43 28.2 Z"/>
    <path d="M5 28.2 A2.2 2.2 0 0 1 5 23.8 L43 23.8 A2.2 2.2 0 0 1 43 28.2 Z"/>
    <path class="gap" d="M5 42.2 A2.2 2.2 0 0 1 5 37.8 L22 37.8 A2.2 2.2 0 0 1 22 42.2 Z"/>
    <path d="M5 42.2 A2.2 2.2 0 0 1 5 37.8 L22 37.8 A2.2 2.2 0 0 1 22 42.2 Z"/>
    </g>
    <g data-part="knobs">
    <path class="gap" d="M9 12 A6 6 0 1 0 21 12 A6 6 0 1 0 9 12 Z"/>
    <path d="M9 12 A6 6 0 1 0 21 12 A6 6 0 1 0 9 12 Z"/>
    <path class="gap" d="M25 26 A6 6 0 1 0 37 26 A6 6 0 1 0 25 26 Z"/>
    <path d="M25 26 A6 6 0 1 0 37 26 A6 6 0 1 0 25 26 Z"/>
    <path class="gap" d="M8 40 A5 5 0 1 0 18 40 A5 5 0 1 0 8 40 Z"/>
    <path d="M8 40 A5 5 0 1 0 18 40 A5 5 0 1 0 8 40 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M37 29.6 C38.344 35.48 39.52 36.656 45.4 38 C39.52 39.344 38.344 40.52 37 46.4 C35.656 40.52 34.48 39.344 28.6 38 C34.48 36.656 35.656 35.48 37 29.6 Z"/>
    <path d="M37 29.6 C38.344 35.48 39.52 36.656 45.4 38 C39.52 39.344 38.344 40.52 37 46.4 C35.656 40.52 34.48 39.344 28.6 38 C34.48 36.656 35.656 35.48 37 29.6 Z"/>
    </g>`,
  line: `
    <g data-part="rails">
    <path class="s ac" d="M5 14.2 A2.2 2.2 0 0 1 5 9.8 L43 9.8 A2.2 2.2 0 0 1 43 14.2 Z"/>
    <path class="s ac" d="M5 28.2 A2.2 2.2 0 0 1 5 23.8 L43 23.8 A2.2 2.2 0 0 1 43 28.2 Z"/>
    <path class="s ac" d="M5 42.2 A2.2 2.2 0 0 1 5 37.8 L22 37.8 A2.2 2.2 0 0 1 22 42.2 Z"/>
    </g>
    <g data-part="knobs">
    <path class="s" d="M9 12 A6 6 0 1 0 21 12 A6 6 0 1 0 9 12 Z"/>
    <path class="s" d="M25 26 A6 6 0 1 0 37 26 A6 6 0 1 0 25 26 Z"/>
    <path class="s" d="M8 40 A5 5 0 1 0 18 40 A5 5 0 1 0 8 40 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M37 29.6 C38.344 35.48 39.52 36.656 45.4 38 C39.52 39.344 38.344 40.52 37 46.4 C35.656 40.52 34.48 39.344 28.6 38 C34.48 36.656 35.656 35.48 37 29.6 Z"/>
    </g>`,
  pen: { 0: "M4.3 12 L43.7 12", 1: "M4.3 26 L43.7 26", 2: "M4.3 40 L22.7 40", 6: [4.4, 6.2] },
  parts: { rails: null, knobs: null, spark: null },
  motion: [
    { verb: "slide", part: "knobs", by: [4, 0], hold: 50, sfx: "tune" },
    { verb: "pop", part: "spark", scale: 1.16, sfx: "none", delay: 130 },
  ],
};
