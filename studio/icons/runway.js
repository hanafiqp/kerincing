// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "runway", label: "Runway", group: "Aircraft", story: "Cleared for takeoff", color: "#7C8DB5", accent: "#FFBE2E",
  body: "stone", size: 4,
  glass: { front: ["strip"], back: ["lamps"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="strip">
    <path class="sh" d="M16.14 6.87 Q17 4 20 4 L28 4 Q31 4 31.86 6.87 L42.14 41.13 Q43 44 40 44 L8 44 Q5 44 5.86 41.13 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.14 6.87 Q17 4 20 4 L28 4 Q31 4 31.86 6.87 L42.14 41.13 Q43 44 40 44 L8 44 Q5 44 5.86 41.13 Z" fill="#7C8DB5"/>
    <path d="M24 9 L24 13 M24 20 L24 26 M24 34 L24 40" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lamps">
    <path class="sh" d="M5.9 12 A2.7 2.7 0 1 0 11.3 12 A2.7 2.7 0 1 0 5.9 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.9 12 A2.7 2.7 0 1 0 11.3 12 A2.7 2.7 0 1 0 5.9 12 Z" fill="#FFBE2E"/>
    <path class="sh" d="M36.7 12 A2.7 2.7 0 1 0 42.1 12 A2.7 2.7 0 1 0 36.7 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.7 12 A2.7 2.7 0 1 0 42.1 12 A2.7 2.7 0 1 0 36.7 12 Z" fill="#FFBE2E"/>
    <path class="sh" d="M1.9 27 A2.7 2.7 0 1 0 7.3 27 A2.7 2.7 0 1 0 1.9 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M1.9 27 A2.7 2.7 0 1 0 7.3 27 A2.7 2.7 0 1 0 1.9 27 Z" fill="#FFBE2E"/>
    <path class="sh" d="M40.7 27 A2.7 2.7 0 1 0 46.1 27 A2.7 2.7 0 1 0 40.7 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M40.7 27 A2.7 2.7 0 1 0 46.1 27 A2.7 2.7 0 1 0 40.7 27 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="strip">
    <path class="gap" d="M16.14 6.87 Q17 4 20 4 L28 4 Q31 4 31.86 6.87 L42.14 41.13 Q43 44 40 44 L8 44 Q5 44 5.86 41.13 Z"/>
    <path d="M16.14 6.87 Q17 4 20 4 L28 4 Q31 4 31.86 6.87 L42.14 41.13 Q43 44 40 44 L8 44 Q5 44 5.86 41.13 Z"/>
    <path class="ko" d="M23.85 9 Q21.95 9 21.95 10.9 L21.95 11.1 Q21.95 13 23.85 13 L24.15 13 Q26.05 13 26.05 11.1 L26.05 10.9 Q26.05 9 24.15 9 Z"/>
    <path class="ko" d="M23.85 20 Q21.95 20 21.95 21.9 L21.95 24.1 Q21.95 26 23.85 26 L24.15 26 Q26.05 26 26.05 24.1 L26.05 21.9 Q26.05 20 24.15 20 Z"/>
    <path class="ko" d="M23.85 34 Q21.95 34 21.95 35.9 L21.95 38.1 Q21.95 40 23.85 40 L24.15 40 Q26.05 40 26.05 38.1 L26.05 35.9 Q26.05 34 24.15 34 Z"/>
    </g>
    <g data-part="lamps">
    <path class="gap" d="M5.9 12 A2.7 2.7 0 1 0 11.3 12 A2.7 2.7 0 1 0 5.9 12 Z"/>
    <path d="M5.9 12 A2.7 2.7 0 1 0 11.3 12 A2.7 2.7 0 1 0 5.9 12 Z"/>
    <path class="gap" d="M36.7 12 A2.7 2.7 0 1 0 42.1 12 A2.7 2.7 0 1 0 36.7 12 Z"/>
    <path d="M36.7 12 A2.7 2.7 0 1 0 42.1 12 A2.7 2.7 0 1 0 36.7 12 Z"/>
    <path class="gap" d="M1.9 27 A2.7 2.7 0 1 0 7.3 27 A2.7 2.7 0 1 0 1.9 27 Z"/>
    <path d="M1.9 27 A2.7 2.7 0 1 0 7.3 27 A2.7 2.7 0 1 0 1.9 27 Z"/>
    <path class="gap" d="M40.7 27 A2.7 2.7 0 1 0 46.1 27 A2.7 2.7 0 1 0 40.7 27 Z"/>
    <path d="M40.7 27 A2.7 2.7 0 1 0 46.1 27 A2.7 2.7 0 1 0 40.7 27 Z"/>
    </g>`,
  line: `
    <g data-part="strip">
    <path class="s" d="M16.14 6.87 Q17 4 20 4 L28 4 Q31 4 31.86 6.87 L42.14 41.13 Q43 44 40 44 L8 44 Q5 44 5.86 41.13 Z"/>
    <path d="M24 9 L24 13 M24 20 L24 26 M24 34 L24 40"/>
    </g>
    <g data-part="lamps">
    <path class="s ac" d="M5.9 12 A2.7 2.7 0 1 0 11.3 12 A2.7 2.7 0 1 0 5.9 12 Z"/>
    <path class="s ac" d="M36.7 12 A2.7 2.7 0 1 0 42.1 12 A2.7 2.7 0 1 0 36.7 12 Z"/>
    <path class="s ac" d="M1.9 27 A2.7 2.7 0 1 0 7.3 27 A2.7 2.7 0 1 0 1.9 27 Z"/>
    <path class="s ac" d="M40.7 27 A2.7 2.7 0 1 0 46.1 27 A2.7 2.7 0 1 0 40.7 27 Z"/>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { strip: null, lamps: null },
  motion: [
    { verb: "pop", part: "lamps", scale: 1.2, sfx: "dots" },
  ],
};
