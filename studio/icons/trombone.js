// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trombone", label: "Trombone", group: "Play & wonders", story: "Slides down a tone", color: "#FFBE2E", accent: "#A3B1CC",
  body: "metal", size: 1,
  glass: { front: ["bell"], back: ["slide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="slide">
    <path class="sh" d="M8 14.4 Q8 16.2 9.8 16.2 L33.5 16.2 Q37.8 16.2 37.8 20.5 L37.8 20.5 Q37.8 24.8 33.5 24.8 L17.8 24.8 Q16 24.8 16 26.6 L16 27.4 Q16 29.2 17.8 29.2 L37.2 29.2 Q42.2 29.2 42.2 24.2 L42.2 16.8 Q42.2 11.8 37.2 11.8 L9.8 11.8 Q8 11.8 8 13.6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8 14.4 Q8 16.2 9.8 16.2 L33.5 16.2 Q37.8 16.2 37.8 20.5 L37.8 20.5 Q37.8 24.8 33.5 24.8 L17.8 24.8 Q16 24.8 16 26.6 L16 27.4 Q16 29.2 17.8 29.2 L37.2 29.2 Q42.2 29.2 42.2 24.2 L42.2 16.8 Q42.2 11.8 37.2 11.8 L9.8 11.8 Q8 11.8 8 13.6 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="bell">
    <path class="sh" d="M3 27 C8 30 12 31 18 31.6 L34 32 V36 L18 36.4 C12 37 8 39 3 43 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 27 C8 30 12 31 18 31.6 L34 32 V36 L18 36.4 C12 37 8 39 3 43 Z" fill="#FFBE2E"/>
    <path class="sh" d="M5 17 A3 3 0 0 1 5 11 L10 11 A3 3 0 0 1 10 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 17 A3 3 0 0 1 5 11 L10 11 A3 3 0 0 1 10 17 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="slide">
    <path class="gap" d="M8 14.4 Q8 16.2 9.8 16.2 L33.5 16.2 Q37.8 16.2 37.8 20.5 L37.8 20.5 Q37.8 24.8 33.5 24.8 L17.8 24.8 Q16 24.8 16 26.6 L16 27.4 Q16 29.2 17.8 29.2 L37.2 29.2 Q42.2 29.2 42.2 24.2 L42.2 16.8 Q42.2 11.8 37.2 11.8 L9.8 11.8 Q8 11.8 8 13.6 Z"/>
    <path d="M8 14.4 Q8 16.2 9.8 16.2 L33.5 16.2 Q37.8 16.2 37.8 20.5 L37.8 20.5 Q37.8 24.8 33.5 24.8 L17.8 24.8 Q16 24.8 16 26.6 L16 27.4 Q16 29.2 17.8 29.2 L37.2 29.2 Q42.2 29.2 42.2 24.2 L42.2 16.8 Q42.2 11.8 37.2 11.8 L9.8 11.8 Q8 11.8 8 13.6 Z"/>
    </g>
    <g data-part="bell">
    <path class="gap" d="M3 27 C8 30 12 31 18 31.6 L34 32 V36 L18 36.4 C12 37 8 39 3 43 Z"/>
    <path d="M3 27 C8 30 12 31 18 31.6 L34 32 V36 L18 36.4 C12 37 8 39 3 43 Z"/>
    <path class="gap" d="M5 17 A3 3 0 0 1 5 11 L10 11 A3 3 0 0 1 10 17 Z"/>
    <path d="M5 17 A3 3 0 0 1 5 11 L10 11 A3 3 0 0 1 10 17 Z"/>
    </g>`,
  line: `
    <g data-part="slide">
    <path class="s ac" d="M8 14.4 Q8 16.2 9.8 16.2 L33.5 16.2 Q37.8 16.2 37.8 20.5 L37.8 20.5 Q37.8 24.8 33.5 24.8 L17.8 24.8 Q16 24.8 16 26.6 L16 27.4 Q16 29.2 17.8 29.2 L37.2 29.2 Q42.2 29.2 42.2 24.2 L42.2 16.8 Q42.2 11.8 37.2 11.8 L9.8 11.8 Q8 11.8 8 13.6 Z"/>
    </g>
    <g data-part="bell">
    <path class="s" d="M3 27 C8 30 12 31 18 31.6 L34 32 V36 L18 36.4 C12 37 8 39 3 43 Z"/>
    <path class="s" d="M5 17 A3 3 0 0 1 5 11 L10 11 A3 3 0 0 1 10 17 Z"/>
    </g>`,
  pen: { 0: "M8 14 L34 14 Q40 14 40 20 L40 21 Q40 27 34 27 L16 27", 1: [20.6, 6.2], 2: "M3.5 14 L11.5 14" },
  parts: { slide: null, bell: null },
  motion: [
    { verb: "slide", part: "slide", by: [4, 0], hold: 50, sfx: "brass" },
  ],
};
