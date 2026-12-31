// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grandfather-clock", label: "Grandfather clock", group: "Home things", story: "Tock, tock", color: "#A9683A", accent: "#FFBE2E",
  body: "wood", size: 3,
  glass: { front: ["case"], back: [], top: ["bob"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M12 16 V11 A12 8.4 0 0 1 36 11 V16 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M12 16 V11 A12 8.4 0 0 1 36 11 V16 Z" fill="#A9683A"/>
    <path class="sh" d="M15.4 16 H32.6 A1.4 1.4 0 0 1 34 17.4 V34.6 A1.4 1.4 0 0 1 32.6 36 H15.4 A1.4 1.4 0 0 1 14 34.6 V17.4 A1.4 1.4 0 0 1 15.4 16 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M15.4 16 H32.6 A1.4 1.4 0 0 1 34 17.4 V34.6 A1.4 1.4 0 0 1 32.6 36 H15.4 A1.4 1.4 0 0 1 14 34.6 V17.4 A1.4 1.4 0 0 1 15.4 16 Z" fill="#A9683A"/>
    <path class="sh" d="M12 35 H36 A2 2 0 0 1 38 37 V42.4 A2 2 0 0 1 36 44.4 H12 A2 2 0 0 1 10 42.4 V37 A2 2 0 0 1 12 35 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M12 35 H36 A2 2 0 0 1 38 37 V42.4 A2 2 0 0 1 36 44.4 H12 A2 2 0 0 1 10 42.4 V37 A2 2 0 0 1 12 35 Z" fill="#A9683A"/>
    <path d="M18.6 12.4 A5.4 5.4 0 1 0 29.4 12.4 A5.4 5.4 0 1 0 18.6 12.4 Z" fill="#ecded4"/>
    <path d="M24 9.4 L24 12.4 L26 13.6" fill="none" stroke="#26315C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bob">
    <path class="sh" d="M22.7 20 A1.3 1.3 0 0 1 25.3 20 L25.3 27 A1.3 1.3 0 0 1 22.7 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.7 20 A1.3 1.3 0 0 1 25.3 20 L25.3 27 A1.3 1.3 0 0 1 22.7 27 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20.2 29 A3.8 3.8 0 1 0 27.8 29 A3.8 3.8 0 1 0 20.2 29 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.2 29 A3.8 3.8 0 1 0 27.8 29 A3.8 3.8 0 1 0 20.2 29 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path class="gap" d="M12 16 V11 A12 8.4 0 0 1 36 11 V16 Z"/>
    <path d="M12 16 V11 A12 8.4 0 0 1 36 11 V16 Z"/>
    <path class="gap" d="M15.4 16 H32.6 A1.4 1.4 0 0 1 34 17.4 V34.6 A1.4 1.4 0 0 1 32.6 36 H15.4 A1.4 1.4 0 0 1 14 34.6 V17.4 A1.4 1.4 0 0 1 15.4 16 Z"/>
    <path d="M15.4 16 H32.6 A1.4 1.4 0 0 1 34 17.4 V34.6 A1.4 1.4 0 0 1 32.6 36 H15.4 A1.4 1.4 0 0 1 14 34.6 V17.4 A1.4 1.4 0 0 1 15.4 16 Z"/>
    <path class="gap" d="M12 35 H36 A2 2 0 0 1 38 37 V42.4 A2 2 0 0 1 36 44.4 H12 A2 2 0 0 1 10 42.4 V37 A2 2 0 0 1 12 35 Z"/>
    <path d="M12 35 H36 A2 2 0 0 1 38 37 V42.4 A2 2 0 0 1 36 44.4 H12 A2 2 0 0 1 10 42.4 V37 A2 2 0 0 1 12 35 Z"/>
    <path class="ko" d="M18.6 12.4 A5.4 5.4 0 1 0 29.4 12.4 A5.4 5.4 0 1 0 18.6 12.4 Z"/>
    <path class="ko" d="M23.93 9.4 Q23.03 9.4 23.03 10.3 L23.03 12.15 Q23.03 12.95 23.71 13.36 L24.73 13.97 Q25.5 14.43 25.96 13.66 L26.04 13.53 Q26.5 12.77 25.74 12.31 L25.66 12.26 Q24.97 11.85 24.97 11.05 L24.97 10.3 Q24.97 9.4 24.07 9.4 Z"/>
    </g>
    <g data-part="bob">
    <path class="gap" d="M22.7 20 A1.3 1.3 0 0 1 25.3 20 L25.3 27 A1.3 1.3 0 0 1 22.7 27 Z"/>
    <path d="M22.7 20 A1.3 1.3 0 0 1 25.3 20 L25.3 27 A1.3 1.3 0 0 1 22.7 27 Z"/>
    <path class="gap" d="M20.2 29 A3.8 3.8 0 1 0 27.8 29 A3.8 3.8 0 1 0 20.2 29 Z"/>
    <path d="M20.2 29 A3.8 3.8 0 1 0 27.8 29 A3.8 3.8 0 1 0 20.2 29 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s" d="M12 16 V11 A12 8.4 0 0 1 36 11 V16 Z"/>
    <path class="s" d="M15.4 16 H32.6 A1.4 1.4 0 0 1 34 17.4 V34.6 A1.4 1.4 0 0 1 32.6 36 H15.4 A1.4 1.4 0 0 1 14 34.6 V17.4 A1.4 1.4 0 0 1 15.4 16 Z"/>
    <path class="s" d="M12 35 H36 A2 2 0 0 1 38 37 V42.4 A2 2 0 0 1 36 44.4 H12 A2 2 0 0 1 10 42.4 V37 A2 2 0 0 1 12 35 Z"/>
    <path class="s lt" d="M18.6 12.4 A5.4 5.4 0 1 0 29.4 12.4 A5.4 5.4 0 1 0 18.6 12.4 Z"/>
    <path d="M24 9.4 L24 12.4 L26 13.6"/>
    </g>
    <g data-part="bob">
    <path class="s ac" d="M22.7 20 A1.3 1.3 0 0 1 25.3 20 L25.3 27 A1.3 1.3 0 0 1 22.7 27 Z"/>
    <path class="s ac" d="M20.2 29 A3.8 3.8 0 1 0 27.8 29 A3.8 3.8 0 1 0 20.2 29 Z"/>
    </g>`,
  pen: { 0: [27.2, 6.2], 1: [24.2, 6.2], 5: "M24 20 L24 27" },
  parts: { case: null, bob: null },
  motion: [
    { verb: "ring", part: "bob", pivot: [24, 19], amp: 14, cycles: 3, tone: "none", sfx: "tram-bell" },
  ],
};
