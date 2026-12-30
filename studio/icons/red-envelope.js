// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "red-envelope", label: "Red envelope", group: "Holidays", story: "Luck inside", color: "#FF5263", accent: "#FFBE2E",
  body: "paper", size: 0.1,
  glass: { front: ["envelope"], back: ["coin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="envelope">
    <path class="sh" d="M12.4 3.6 H35.6 A4.4 4.4 0 0 1 40 8 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12.4 3.6 H35.6 A4.4 4.4 0 0 1 40 8 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z" fill="#FF5263"/>
    <path d="M9.4 13 L24 20 L38.6 13" fill="none" stroke="#c14256" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="coin">
    <path class="sh" d="M16.6 25 A7.4 7.4 0 1 0 31.4 25 A7.4 7.4 0 1 0 16.6 25 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.6 25 A7.4 7.4 0 1 0 31.4 25 A7.4 7.4 0 1 0 16.6 25 Z" fill="#FFBE2E"/>
    <path d="M22.2 22.4 H25.8 A0.8 0.8 0 0 1 26.6 23.2 V26.8 A0.8 0.8 0 0 1 25.8 27.6 H22.2 A0.8 0.8 0 0 1 21.4 26.8 V23.2 A0.8 0.8 0 0 1 22.2 22.4 Z" fill="#c1922f"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="envelope">
    <path class="gap" d="M12.4 3.6 H35.6 A4.4 4.4 0 0 1 40 8 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path d="M12.4 3.6 H35.6 A4.4 4.4 0 0 1 40 8 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path class="ko" d="M9.35 13.11 Q8.7 14.46 10.05 15.11 L23.28 21.45 Q24 21.8 24.72 21.45 L37.95 15.11 Q39.3 14.46 38.65 13.11 L38.55 12.89 Q37.9 11.54 36.55 12.19 L24.72 17.86 Q24 18.2 23.28 17.86 L11.45 12.19 Q10.1 11.54 9.45 12.89 Z"/>
    </g>
    <g data-part="coin">
    <path class="gap" d="M16.6 25 A7.4 7.4 0 1 0 31.4 25 A7.4 7.4 0 1 0 16.6 25 Z"/>
    <path d="M16.6 25 A7.4 7.4 0 1 0 31.4 25 A7.4 7.4 0 1 0 16.6 25 Z"/>
    <path class="ko" d="M22.2 22.4 H25.8 A0.8 0.8 0 0 1 26.6 23.2 V26.8 A0.8 0.8 0 0 1 25.8 27.6 H22.2 A0.8 0.8 0 0 1 21.4 26.8 V23.2 A0.8 0.8 0 0 1 22.2 22.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="envelope">
    <path class="s" d="M12.4 3.6 H35.6 A4.4 4.4 0 0 1 40 8 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 V8 A4.4 4.4 0 0 1 12.4 3.6 Z"/>
    <path d="M9.4 13 L24 20 L38.6 13"/>
    </g>
    <g data-part="coin">
    <path class="s ac" d="M16.6 25 A7.4 7.4 0 1 0 31.4 25 A7.4 7.4 0 1 0 16.6 25 Z"/>
    <path class="s lt" d="M22.2 22.4 H25.8 A0.8 0.8 0 0 1 26.6 23.2 V26.8 A0.8 0.8 0 0 1 25.8 27.6 H22.2 A0.8 0.8 0 0 1 21.4 26.8 V23.2 A0.8 0.8 0 0 1 22.2 22.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [14, 7.4] },
  parts: { all: null, envelope: "all", coin: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "coin" },
  ],
};
