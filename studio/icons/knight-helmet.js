// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "knight-helmet", label: "Knight helmet", group: "Tales & fantasy", story: "Cannot hear you in here", color: "#A3B1CC", accent: "#FF5263",
  body: "metal", size: 1,
  glass: { front: ["helmet"], back: ["plume"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plume">
    <path class="sh" d="M23 11 C22 3 31 1 40 5 C45 8 45 16 42 21 C39 15 33 11 26 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M23 11 C22 3 31 1 40 5 C45 8 45 16 42 21 C39 15 33 11 26 12 Z" fill="#FF5263"/>
    </g>
    <g data-part="helmet">
    <path class="sh" d="M24 9 C34 9 39 16 39 25 V38 L24 45 L9 38 V25 C9 16 14 9 24 9 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M24 9 C34 9 39 16 39 25 V38 L24 45 L9 38 V25 C9 16 14 9 24 9 Z" fill="#A3B1CC"/>
    <path d="M15 23 L33 23 M24 23 L24 39 M17.6 31 L17.6 34 M30.4 31 L30.4 34" fill="none" stroke="#26315C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plume">
    <path class="gap" d="M23 11 C22 3 31 1 40 5 C45 8 45 16 42 21 C39 15 33 11 26 12 Z"/>
    <path d="M23 11 C22 3 31 1 40 5 C45 8 45 16 42 21 C39 15 33 11 26 12 Z"/>
    </g>
    <g data-part="helmet">
    <path class="gap" d="M24 9 C34 9 39 16 39 25 V38 L24 45 L9 38 V25 C9 16 14 9 24 9 Z"/>
    <path d="M24 9 C34 9 39 16 39 25 V38 L24 45 L9 38 V25 C9 16 14 9 24 9 Z"/>
    <path class="ko" d="M15 23.13 Q15 24.73 16.6 24.73 L31.4 24.73 Q33 24.73 33 23.13 L33 22.87 Q33 21.27 31.4 21.27 L16.6 21.27 Q15 21.27 15 22.87 Z"/>
    <path class="ko" d="M23.87 23 Q22.27 23 22.27 24.6 L22.27 37.4 Q22.27 39 23.87 39 L24.13 39 Q25.73 39 25.73 37.4 L25.73 24.6 Q25.73 23 24.13 23 Z"/>
    <path class="ko" d="M17.37 31 Q15.87 31 15.87 32.5 L15.87 32.5 Q15.87 34 17.37 34 L17.83 34 Q19.33 34 19.33 32.5 L19.33 32.5 Q19.33 31 17.83 31 Z"/>
    <path class="ko" d="M30.17 31 Q28.67 31 28.67 32.5 L28.67 32.5 Q28.67 34 30.17 34 L30.63 34 Q32.13 34 32.13 32.5 L32.13 32.5 Q32.13 31 30.63 31 Z"/>
    </g>`,
  line: `
    <g data-part="plume">
    <path class="s ac" d="M23 11 C22 3 31 1 40 5 C45 8 45 16 42 21 C39 15 33 11 26 12 Z"/>
    </g>
    <g data-part="helmet">
    <path class="s" d="M24 9 C34 9 39 16 39 25 V38 L24 45 L9 38 V25 C9 16 14 9 24 9 Z"/>
    <path d="M15 23 L33 23 M24 23 L24 39 M17.6 31 L17.6 34 M30.4 31 L30.4 34"/>
    </g>`,
  pen: { 1: [27.2, 7.4] },
  parts: { plume: null, helmet: null },
  motion: [
    { verb: "slide", part: "helmet", by: [0, -3], hold: 50, sfx: "clink" },
    { verb: "ring", part: "plume", pivot: [25, 11], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
