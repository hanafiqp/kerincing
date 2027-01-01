// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "glucose-meter", label: "Glucose meter", group: "Medicine", story: "After the cake", color: "#16B8C4", accent: "#FF5263",
  body: "plastic", size: 0.3,
  glass: { front: ["screen"], back: ["strip", "meter"], top: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="strip">
    <path class="sh" d="M21 2.4 H27 A2 2 0 0 1 29 4.4 V13.4 A2 2 0 0 1 27 15.4 H21 A2 2 0 0 1 19 13.4 V4.4 A2 2 0 0 1 21 2.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21 2.4 H27 A2 2 0 0 1 29 4.4 V13.4 A2 2 0 0 1 27 15.4 H21 A2 2 0 0 1 19 13.4 V4.4 A2 2 0 0 1 21 2.4 Z" fill="#FF5263"/>
    </g>
    <g data-part="meter">
    <path class="sh" d="M13 11 H35 A5 5 0 0 1 40 16 C40 28 38 45 24 45 C10 45 8 28 8 16 A5 5 0 0 1 13 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M13 11 H35 A5 5 0 0 1 40 16 C40 28 38 45 24 45 C10 45 8 28 8 16 A5 5 0 0 1 13 11 Z" fill="#16B8C4"/>
    </g>
    <g data-part="screen">
    <path class="sh" d="M16.2 16 H31.8 A2.6 2.6 0 0 1 34.4 18.6 V25.4 A2.6 2.6 0 0 1 31.8 28 H16.2 A2.6 2.6 0 0 1 13.6 25.4 V18.6 A2.6 2.6 0 0 1 16.2 16 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M16.2 16 H31.8 A2.6 2.6 0 0 1 34.4 18.6 V25.4 A2.6 2.6 0 0 1 31.8 28 H16.2 A2.6 2.6 0 0 1 13.6 25.4 V18.6 A2.6 2.6 0 0 1 16.2 16 Z" fill="#26315C"/>
    <path d="M18 22 L21 22 L23 19.6 L25 24.4 L27 22 L30 22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M20.6 36 A3.4 3.4 0 1 0 27.4 36 A3.4 3.4 0 1 0 20.6 36 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.6 36 A3.4 3.4 0 1 0 27.4 36 A3.4 3.4 0 1 0 20.6 36 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="strip">
    <path class="gap" d="M21 2.4 H27 A2 2 0 0 1 29 4.4 V13.4 A2 2 0 0 1 27 15.4 H21 A2 2 0 0 1 19 13.4 V4.4 A2 2 0 0 1 21 2.4 Z"/>
    <path d="M21 2.4 H27 A2 2 0 0 1 29 4.4 V13.4 A2 2 0 0 1 27 15.4 H21 A2 2 0 0 1 19 13.4 V4.4 A2 2 0 0 1 21 2.4 Z"/>
    </g>
    <g data-part="meter">
    <path class="gap" d="M13 11 H35 A5 5 0 0 1 40 16 C40 28 38 45 24 45 C10 45 8 28 8 16 A5 5 0 0 1 13 11 Z"/>
    <path d="M13 11 H35 A5 5 0 0 1 40 16 C40 28 38 45 24 45 C10 45 8 28 8 16 A5 5 0 0 1 13 11 Z"/>
    </g>
    <g data-part="screen">
    <path class="gap" d="M16.2 16 H31.8 A2.6 2.6 0 0 1 34.4 18.6 V25.4 A2.6 2.6 0 0 1 31.8 28 H16.2 A2.6 2.6 0 0 1 13.6 25.4 V18.6 A2.6 2.6 0 0 1 16.2 16 Z"/>
    <path d="M16.2 16 H31.8 A2.6 2.6 0 0 1 34.4 18.6 V25.4 A2.6 2.6 0 0 1 31.8 28 H16.2 A2.6 2.6 0 0 1 13.6 25.4 V18.6 A2.6 2.6 0 0 1 16.2 16 Z"/>
    <path class="ko" d="M18 22.1 Q18 23.4 19.3 23.4 L20.93 23.4 Q21.66 23.4 22.13 22.84 L22.13 22.84 Q22.6 22.28 22.88 22.95 L24.29 26.34 Q24.6 27.08 25.11 26.46 L27.15 24.02 Q27.66 23.4 28.46 23.4 L28.83 23.4 Q30 23.4 30 22.23 L30 21.9 Q30 20.6 28.7 20.6 L27.07 20.6 Q26.34 20.6 25.87 21.16 L25.87 21.16 Q25.4 21.72 25.12 21.05 L23.71 17.66 Q23.4 16.92 22.89 17.54 L20.85 19.98 Q20.34 20.6 19.54 20.6 L19.17 20.6 Q18 20.6 18 21.77 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M20.6 36 A3.4 3.4 0 1 0 27.4 36 A3.4 3.4 0 1 0 20.6 36 Z"/>
    <path d="M20.6 36 A3.4 3.4 0 1 0 27.4 36 A3.4 3.4 0 1 0 20.6 36 Z"/>
    </g>`,
  line: `
    <g data-part="strip">
    <path class="s ac" d="M21 2.4 H27 A2 2 0 0 1 29 4.4 V13.4 A2 2 0 0 1 27 15.4 H21 A2 2 0 0 1 19 13.4 V4.4 A2 2 0 0 1 21 2.4 Z"/>
    </g>
    <g data-part="meter">
    <path class="s" d="M13 11 H35 A5 5 0 0 1 40 16 C40 28 38 45 24 45 C10 45 8 28 8 16 A5 5 0 0 1 13 11 Z"/>
    </g>
    <g data-part="screen">
    <path class="s ac" d="M16.2 16 H31.8 A2.6 2.6 0 0 1 34.4 18.6 V25.4 A2.6 2.6 0 0 1 31.8 28 H16.2 A2.6 2.6 0 0 1 13.6 25.4 V18.6 A2.6 2.6 0 0 1 16.2 16 Z"/>
    <path d="M18 22 L21 22 L23 19.6 L25 24.4 L27 22 L30 22"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M20.6 36 A3.4 3.4 0 1 0 27.4 36 A3.4 3.4 0 1 0 20.6 36 Z"/>
    </g>`,
  pen: { 1: [31.4, 7.4] },
  parts: { strip: null, meter: null, screen: null, button: null },
  motion: [
    { verb: "press", part: "button", depth: 1.6, sfx: "beep" },
  ],
};
