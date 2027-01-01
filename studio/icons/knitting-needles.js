// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "knitting-needles", label: "Knitting needles", group: "Wear & sew", story: "One more row", color: "#FF5C93", accent: "#FFBE2E",
  body: "cloth", size: 0.3,
  glass: { front: ["knit"], back: ["needles"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="needles">
    <path class="sh" d="M5.56 8.39 A2 2 0 0 1 8.44 5.61 L34.44 32.61 A2 2 0 0 1 31.56 35.39 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.56 8.39 A2 2 0 0 1 8.44 5.61 L34.44 32.61 A2 2 0 0 1 31.56 35.39 Z" fill="#FFBE2E"/>
    <path class="sh" d="M39.56 5.61 A2 2 0 0 1 42.44 8.39 L16.44 35.39 A2 2 0 0 1 13.56 32.61 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M39.56 5.61 A2 2 0 0 1 42.44 8.39 L16.44 35.39 A2 2 0 0 1 13.56 32.61 Z" fill="#FFBE2E"/>
    <path class="sh" d="M2.8 6.6 A4.2 4.2 0 1 0 11.2 6.6 A4.2 4.2 0 1 0 2.8 6.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M2.8 6.6 A4.2 4.2 0 1 0 11.2 6.6 A4.2 4.2 0 1 0 2.8 6.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M36.8 6.6 A4.2 4.2 0 1 0 45.2 6.6 A4.2 4.2 0 1 0 36.8 6.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.8 6.6 A4.2 4.2 0 1 0 45.2 6.6 A4.2 4.2 0 1 0 36.8 6.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="knit">
    <path class="sh" d="M14 22 H34 A5 5 0 0 1 39 27 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V27 A5 5 0 0 1 14 22 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14 22 H34 A5 5 0 0 1 39 27 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V27 A5 5 0 0 1 14 22 Z" fill="#FF5C93"/>
    <path d="M15 30 L18 33 L21 30 L24 33 L27 30 L30 33 L33 30 M15 37 L18 40 L21 37 L24 40 L27 37 L30 40 L33 37" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="needles">
    <path class="gap" d="M5.56 8.39 A2 2 0 0 1 8.44 5.61 L34.44 32.61 A2 2 0 0 1 31.56 35.39 Z"/>
    <path d="M5.56 8.39 A2 2 0 0 1 8.44 5.61 L34.44 32.61 A2 2 0 0 1 31.56 35.39 Z"/>
    <path class="gap" d="M39.56 5.61 A2 2 0 0 1 42.44 8.39 L16.44 35.39 A2 2 0 0 1 13.56 32.61 Z"/>
    <path d="M39.56 5.61 A2 2 0 0 1 42.44 8.39 L16.44 35.39 A2 2 0 0 1 13.56 32.61 Z"/>
    <path class="gap" d="M2.8 6.6 A4.2 4.2 0 1 0 11.2 6.6 A4.2 4.2 0 1 0 2.8 6.6 Z"/>
    <path d="M2.8 6.6 A4.2 4.2 0 1 0 11.2 6.6 A4.2 4.2 0 1 0 2.8 6.6 Z"/>
    <path class="gap" d="M36.8 6.6 A4.2 4.2 0 1 0 45.2 6.6 A4.2 4.2 0 1 0 36.8 6.6 Z"/>
    <path d="M36.8 6.6 A4.2 4.2 0 1 0 45.2 6.6 A4.2 4.2 0 1 0 36.8 6.6 Z"/>
    </g>
    <g data-part="knit">
    <path class="gap" d="M14 22 H34 A5 5 0 0 1 39 27 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V27 A5 5 0 0 1 14 22 Z"/>
    <path d="M14 22 H34 A5 5 0 0 1 39 27 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V27 A5 5 0 0 1 14 22 Z"/>
    <path class="ko" d="M14.92 30.08 Q13.93 31.07 14.92 32.06 L17.43 34.57 Q18 35.14 18.57 34.57 L20.43 32.7 Q21 32.14 21.57 32.7 L23.43 34.57 Q24 35.14 24.57 34.57 L26.43 32.7 Q27 32.14 27.57 32.7 L29.43 34.57 Q30 35.14 30.57 34.57 L33.08 32.06 Q34.07 31.07 33.08 30.08 L32.9 29.9 Q31.93 28.93 30.97 29.9 L30.57 30.3 Q30 30.86 29.43 30.3 L27.57 28.43 Q27 27.86 26.43 28.43 L24.57 30.3 Q24 30.86 23.43 30.3 L21.57 28.43 Q21 27.86 20.43 28.43 L18.57 30.3 Q18 30.86 17.43 30.3 L17.03 29.9 Q16.07 28.93 15.1 29.9 Z"/>
    <path class="ko" d="M14.92 37.08 Q13.93 38.07 14.92 39.06 L17.43 41.57 Q18 42.14 18.57 41.57 L20.43 39.7 Q21 39.14 21.57 39.7 L23.43 41.57 Q24 42.14 24.57 41.57 L26.43 39.7 Q27 39.14 27.57 39.7 L29.43 41.57 Q30 42.14 30.57 41.57 L33.08 39.06 Q34.07 38.07 33.08 37.08 L32.9 36.9 Q31.93 35.93 30.97 36.9 L30.57 37.3 Q30 37.86 29.43 37.3 L27.57 35.43 Q27 34.86 26.43 35.43 L24.57 37.3 Q24 37.86 23.43 37.3 L21.57 35.43 Q21 34.86 20.43 35.43 L18.57 37.3 Q18 37.86 17.43 37.3 L17.03 36.9 Q16.07 35.93 15.1 36.9 Z"/>
    </g>`,
  line: `
    <g data-part="needles">
    <path class="s ac" d="M5.56 8.39 A2 2 0 0 1 8.44 5.61 L34.44 32.61 A2 2 0 0 1 31.56 35.39 Z"/>
    <path class="s ac" d="M39.56 5.61 A2 2 0 0 1 42.44 8.39 L16.44 35.39 A2 2 0 0 1 13.56 32.61 Z"/>
    <path class="s ac" d="M2.8 6.6 A4.2 4.2 0 1 0 11.2 6.6 A4.2 4.2 0 1 0 2.8 6.6 Z"/>
    <path class="s ac" d="M36.8 6.6 A4.2 4.2 0 1 0 45.2 6.6 A4.2 4.2 0 1 0 36.8 6.6 Z"/>
    </g>
    <g data-part="knit">
    <path class="s" d="M14 22 H34 A5 5 0 0 1 39 27 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V27 A5 5 0 0 1 14 22 Z"/>
    <path d="M15 30 L18 33 L21 30 L24 33 L27 30 L30 33 L33 30 M15 37 L18 40 L21 37 L24 40 L27 37 L30 40 L33 37"/>
    </g>`,
  pen: { 0: "M6.65 6.64 L33.35 34.36", 1: "M41.35 6.64 L14.65 34.36", 4: [29, 6.8] },
  parts: { needles: null, knit: null },
  motion: [
    { verb: "ring", part: "needles", pivot: [24, 40], amp: 6, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
