// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "love-letter", label: "Love letter", group: "Holidays", story: "Sealed with a kiss", color: "#FF5C93", accent: "#FF5263",
  body: "paper", size: 0.1,
  glass: { front: ["letter"], back: ["seal"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="letter">
    <path class="sh" d="M8.6 9 H39.4 A5 5 0 0 1 44.4 14 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V14 A5 5 0 0 1 8.6 9 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8.6 9 H39.4 A5 5 0 0 1 44.4 14 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V14 A5 5 0 0 1 8.6 9 Z" fill="#FF5C93"/>
    <path d="M6 13 L24 26 L42 13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="seal">
    <path class="sh" d="M24 36.1 C19.41 32.86 14.55 29.08 14.55 24.76 C14.55 19.09 21.57 18.01 24 23.14 C26.43 18.01 33.45 19.09 33.45 24.76 C33.45 29.08 28.59 32.86 24 36.1 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 36.1 C19.41 32.86 14.55 29.08 14.55 24.76 C14.55 19.09 21.57 18.01 24 23.14 C26.43 18.01 33.45 19.09 33.45 24.76 C33.45 29.08 28.59 32.86 24 36.1 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="letter">
    <path class="gap" d="M8.6 9 H39.4 A5 5 0 0 1 44.4 14 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V14 A5 5 0 0 1 8.6 9 Z"/>
    <path d="M8.6 9 H39.4 A5 5 0 0 1 44.4 14 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V14 A5 5 0 0 1 8.6 9 Z"/>
    <path class="ko" d="M5.93 13.1 Q5.05 14.31 6.27 15.19 L23.35 27.53 Q24 28 24.65 27.53 L41.73 15.19 Q42.95 14.31 42.07 13.1 L41.93 12.9 Q41.05 11.69 39.84 12.56 L24.65 23.53 Q24 24 23.35 23.53 L8.16 12.56 Q6.95 11.69 6.07 12.9 Z"/>
    </g>
    <g data-part="seal">
    <path class="gap" d="M24 36.1 C19.41 32.86 14.55 29.08 14.55 24.76 C14.55 19.09 21.57 18.01 24 23.14 C26.43 18.01 33.45 19.09 33.45 24.76 C33.45 29.08 28.59 32.86 24 36.1 Z"/>
    <path d="M24 36.1 C19.41 32.86 14.55 29.08 14.55 24.76 C14.55 19.09 21.57 18.01 24 23.14 C26.43 18.01 33.45 19.09 33.45 24.76 C33.45 29.08 28.59 32.86 24 36.1 Z"/>
    </g>`,
  line: `
    <g data-part="letter">
    <path class="s" d="M8.6 9 H39.4 A5 5 0 0 1 44.4 14 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V14 A5 5 0 0 1 8.6 9 Z"/>
    <path d="M6 13 L24 26 L42 13"/>
    </g>
    <g data-part="seal">
    <path class="s ac" d="M24 36.1 C19.41 32.86 14.55 29.08 14.55 24.76 C14.55 19.09 21.57 18.01 24 23.14 C26.43 18.01 33.45 19.09 33.45 24.76 C33.45 29.08 28.59 32.86 24 36.1 Z"/>
    </g>`,
  pen: { 0: [20, 7.4] },
  parts: { letter: null, seal: null },
  motion: [
    { verb: "pop", part: "seal", scale: 1.24, sfx: "heartbeat", beats: 2 },
  ],
};
