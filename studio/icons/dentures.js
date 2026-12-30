// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dentures", label: "Dentures", group: "Medicine", story: "Clack together", color: "#FF5C93", accent: "#A3B1CC",
  body: "plastic", size: 0.2,
  glass: { front: ["top", "low"], back: ["teeth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="teeth">
    <path class="sh" d="M12.4 14 H35.6 A2.4 2.4 0 0 1 38 16.4 V20.6 A2.4 2.4 0 0 1 35.6 23 H12.4 A2.4 2.4 0 0 1 10 20.6 V16.4 A2.4 2.4 0 0 1 12.4 14 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 H35.6 A2.4 2.4 0 0 1 38 16.4 V20.6 A2.4 2.4 0 0 1 35.6 23 H12.4 A2.4 2.4 0 0 1 10 20.6 V16.4 A2.4 2.4 0 0 1 12.4 14 Z" fill="#A3B1CC"/>
    <path class="sh" d="M12.4 25 H35.6 A2.4 2.4 0 0 1 38 27.4 V31.6 A2.4 2.4 0 0 1 35.6 34 H12.4 A2.4 2.4 0 0 1 10 31.6 V27.4 A2.4 2.4 0 0 1 12.4 25 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M12.4 25 H35.6 A2.4 2.4 0 0 1 38 27.4 V31.6 A2.4 2.4 0 0 1 35.6 34 H12.4 A2.4 2.4 0 0 1 10 31.6 V27.4 A2.4 2.4 0 0 1 12.4 25 Z" fill="#A3B1CC"/>
    <path d="M17 14.4 L17 22.6 M24 14.4 L24 22.6 M31 14.4 L31 22.6 M17 25.4 L17 33.6 M24 25.4 L24 33.6 M31 25.4 L31 33.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M4 16 C4 8 12 4 24 4 C36 4 44 8 44 16 V20 H38 V14 H10 V20 H4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 16 C4 8 12 4 24 4 C36 4 44 8 44 16 V20 H38 V14 H10 V20 H4 Z" fill="#FF5C93"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M4 32 C4 40 12 44 24 44 C36 44 44 40 44 32 V28 H38 V34 H10 V28 H4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 32 C4 40 12 44 24 44 C36 44 44 40 44 32 V28 H38 V34 H10 V28 H4 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="teeth">
    <path class="gap" d="M12.4 14 H35.6 A2.4 2.4 0 0 1 38 16.4 V20.6 A2.4 2.4 0 0 1 35.6 23 H12.4 A2.4 2.4 0 0 1 10 20.6 V16.4 A2.4 2.4 0 0 1 12.4 14 Z"/>
    <path d="M12.4 14 H35.6 A2.4 2.4 0 0 1 38 16.4 V20.6 A2.4 2.4 0 0 1 35.6 23 H12.4 A2.4 2.4 0 0 1 10 20.6 V16.4 A2.4 2.4 0 0 1 12.4 14 Z"/>
    <path class="gap" d="M12.4 25 H35.6 A2.4 2.4 0 0 1 38 27.4 V31.6 A2.4 2.4 0 0 1 35.6 34 H12.4 A2.4 2.4 0 0 1 10 31.6 V27.4 A2.4 2.4 0 0 1 12.4 25 Z"/>
    <path d="M12.4 25 H35.6 A2.4 2.4 0 0 1 38 27.4 V31.6 A2.4 2.4 0 0 1 35.6 34 H12.4 A2.4 2.4 0 0 1 10 31.6 V27.4 A2.4 2.4 0 0 1 12.4 25 Z"/>
    <path class="ko" d="M16.9 14.4 Q15.7 14.4 15.7 15.6 L15.7 21.4 Q15.7 22.6 16.9 22.6 L17.1 22.6 Q18.3 22.6 18.3 21.4 L18.3 15.6 Q18.3 14.4 17.1 14.4 Z"/>
    <path class="ko" d="M23.9 14.4 Q22.7 14.4 22.7 15.6 L22.7 21.4 Q22.7 22.6 23.9 22.6 L24.1 22.6 Q25.3 22.6 25.3 21.4 L25.3 15.6 Q25.3 14.4 24.1 14.4 Z"/>
    <path class="ko" d="M30.9 14.4 Q29.7 14.4 29.7 15.6 L29.7 21.4 Q29.7 22.6 30.9 22.6 L31.1 22.6 Q32.3 22.6 32.3 21.4 L32.3 15.6 Q32.3 14.4 31.1 14.4 Z"/>
    <path class="ko" d="M16.9 25.4 Q15.7 25.4 15.7 26.6 L15.7 32.4 Q15.7 33.6 16.9 33.6 L17.1 33.6 Q18.3 33.6 18.3 32.4 L18.3 26.6 Q18.3 25.4 17.1 25.4 Z"/>
    <path class="ko" d="M23.9 25.4 Q22.7 25.4 22.7 26.6 L22.7 32.4 Q22.7 33.6 23.9 33.6 L24.1 33.6 Q25.3 33.6 25.3 32.4 L25.3 26.6 Q25.3 25.4 24.1 25.4 Z"/>
    <path class="ko" d="M30.9 25.4 Q29.7 25.4 29.7 26.6 L29.7 32.4 Q29.7 33.6 30.9 33.6 L31.1 33.6 Q32.3 33.6 32.3 32.4 L32.3 26.6 Q32.3 25.4 31.1 25.4 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M4 16 C4 8 12 4 24 4 C36 4 44 8 44 16 V20 H38 V14 H10 V20 H4 Z"/>
    <path d="M4 16 C4 8 12 4 24 4 C36 4 44 8 44 16 V20 H38 V14 H10 V20 H4 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M4 32 C4 40 12 44 24 44 C36 44 44 40 44 32 V28 H38 V34 H10 V28 H4 Z"/>
    <path d="M4 32 C4 40 12 44 24 44 C36 44 44 40 44 32 V28 H38 V34 H10 V28 H4 Z"/>
    </g>`,
  line: `
    <g data-part="teeth">
    <path class="s ac" d="M12.4 14 H35.6 A2.4 2.4 0 0 1 38 16.4 V20.6 A2.4 2.4 0 0 1 35.6 23 H12.4 A2.4 2.4 0 0 1 10 20.6 V16.4 A2.4 2.4 0 0 1 12.4 14 Z"/>
    <path class="s ac" d="M12.4 25 H35.6 A2.4 2.4 0 0 1 38 27.4 V31.6 A2.4 2.4 0 0 1 35.6 34 H12.4 A2.4 2.4 0 0 1 10 31.6 V27.4 A2.4 2.4 0 0 1 12.4 25 Z"/>
    <path d="M17 14.4 L17 22.6 M24 14.4 L24 22.6 M31 14.4 L31 22.6 M17 25.4 L17 33.6 M24 25.4 L24 33.6 M31 25.4 L31 33.6"/>
    </g>
    <g data-part="top">
    <path class="s" d="M4 16 C4 8 12 4 24 4 C36 4 44 8 44 16 V20 H38 V14 H10 V20 H4 Z"/>
    </g>
    <g data-part="low">
    <path class="s" d="M4 32 C4 40 12 44 24 44 C36 44 44 40 44 32 V28 H38 V34 H10 V28 H4 Z"/>
    </g>`,
  pen: { 3: [36.8, 7.4], 4: [46.4, 7.4] },
  parts: { teeth: null, top: null, low: null },
  motion: [
    { verb: "slide", part: "top", by: [0, 2], hold: 50, sfx: "chop", beats: 2 },
    { verb: "slide", part: "low", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
