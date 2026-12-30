// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "supermarket", label: "Supermarket", group: "Buildings", story: "Doors slide apart", color: "#2FC274", accent: "#FFBE2E",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7.4 18 H40.6 A2.4 2.4 0 0 1 43 20.4 V41.6 A2.4 2.4 0 0 1 40.6 44 H7.4 A2.4 2.4 0 0 1 5 41.6 V20.4 A2.4 2.4 0 0 1 7.4 18 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.4 18 H40.6 A2.4 2.4 0 0 1 43 20.4 V41.6 A2.4 2.4 0 0 1 40.6 44 H7.4 A2.4 2.4 0 0 1 5 41.6 V20.4 A2.4 2.4 0 0 1 7.4 18 Z" fill="#2FC274"/>
    <path d="M13.4 27 H34.6 A1.4 1.4 0 0 1 36 28.4 V42.6 A1.4 1.4 0 0 1 34.6 44 H13.4 A1.4 1.4 0 0 1 12 42.6 V28.4 A1.4 1.4 0 0 1 13.4 27 Z" fill="#d1f2e0"/>
    <path d="M24 28.4 L24 43" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M8 4 H40 L45 17 A5 5 0 0 1 35.4 18 A5 5 0 0 1 24 18 A5 5 0 0 1 12.6 18 A5 5 0 0 1 3 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 L45 17 A5 5 0 0 1 35.4 18 A5 5 0 0 1 24 18 A5 5 0 0 1 12.6 18 A5 5 0 0 1 3 17 Z" fill="#FFBE2E"/>
    <path d="M17.6 5.4 L14 16 M30.4 5.4 L34 16" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7.4 18 H40.6 A2.4 2.4 0 0 1 43 20.4 V41.6 A2.4 2.4 0 0 1 40.6 44 H7.4 A2.4 2.4 0 0 1 5 41.6 V20.4 A2.4 2.4 0 0 1 7.4 18 Z"/>
    <path d="M7.4 18 H40.6 A2.4 2.4 0 0 1 43 20.4 V41.6 A2.4 2.4 0 0 1 40.6 44 H7.4 A2.4 2.4 0 0 1 5 41.6 V20.4 A2.4 2.4 0 0 1 7.4 18 Z"/>
    <path class="ko" d="M13.4 27 H34.6 A1.4 1.4 0 0 1 36 28.4 V42.6 A1.4 1.4 0 0 1 34.6 44 H13.4 A1.4 1.4 0 0 1 12 42.6 V28.4 A1.4 1.4 0 0 1 13.4 27 Z"/>
    <path class="ko" d="M23.9 28.4 Q22.6 28.4 22.6 29.7 L22.6 41.7 Q22.6 43 23.9 43 L24.1 43 Q25.4 43 25.4 41.7 L25.4 29.7 Q25.4 28.4 24.1 28.4 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M8 4 H40 L45 17 A5 5 0 0 1 35.4 18 A5 5 0 0 1 24 18 A5 5 0 0 1 12.6 18 A5 5 0 0 1 3 17 Z"/>
    <path d="M8 4 H40 L45 17 A5 5 0 0 1 35.4 18 A5 5 0 0 1 24 18 A5 5 0 0 1 12.6 18 A5 5 0 0 1 3 17 Z"/>
    <path class="ko" d="M17.5 5.37 Q16.27 4.95 15.85 6.18 L13.09 14.32 Q12.67 15.55 13.9 15.97 L14.1 16.03 Q15.33 16.45 15.75 15.22 L18.51 7.08 Q18.93 5.85 17.7 5.43 Z"/>
    <path class="ko" d="M30.3 5.43 Q29.07 5.85 29.49 7.08 L32.25 15.22 Q32.67 16.45 33.9 16.03 L34.1 15.97 Q35.33 15.55 34.91 14.32 L32.15 6.18 Q31.73 4.95 30.5 5.37 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7.4 18 H40.6 A2.4 2.4 0 0 1 43 20.4 V41.6 A2.4 2.4 0 0 1 40.6 44 H7.4 A2.4 2.4 0 0 1 5 41.6 V20.4 A2.4 2.4 0 0 1 7.4 18 Z"/>
    <path class="s lt" d="M13.4 27 H34.6 A1.4 1.4 0 0 1 36 28.4 V42.6 A1.4 1.4 0 0 1 34.6 44 H13.4 A1.4 1.4 0 0 1 12 42.6 V28.4 A1.4 1.4 0 0 1 13.4 27 Z"/>
    <path d="M24 28.4 L24 43"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M8 4 H40 L45 17 A5 5 0 0 1 35.4 18 A5 5 0 0 1 24 18 A5 5 0 0 1 12.6 18 A5 5 0 0 1 3 17 Z"/>
    <path d="M17.6 5.4 L14 16 M30.4 5.4 L34 16"/>
    </g>`,
  pen: { 0: [44.6, 7.4], 3: [33.8, 7.4] },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "top", depth: 2, sfx: "beep" },
  ],
};
