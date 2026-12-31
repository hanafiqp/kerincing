// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "voltmeter", label: "Voltmeter", group: "Lab & physics", story: "The needle jumps", color: "#2FC274", accent: "#FF5263",
  body: "plastic", size: 0.6,
  glass: { front: ["meter"], back: ["probes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="probes">
    <path class="sh" d="M14.82 37.91 Q13.03 37.02 12.14 38.8 L10.93 41.23 Q10.03 43.02 11.82 43.91 L12.18 44.09 Q13.97 44.98 14.86 43.2 L16.07 40.77 Q16.97 38.98 15.18 38.09 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14.82 37.91 Q13.03 37.02 12.14 38.8 L10.93 41.23 Q10.03 43.02 11.82 43.91 L12.18 44.09 Q13.97 44.98 14.86 43.2 L16.07 40.77 Q16.97 38.98 15.18 38.09 Z" fill="#FF5263"/>
    <path class="sh" d="M32.82 38.09 Q31.03 38.98 31.93 40.77 L33.14 43.2 Q34.03 44.98 35.82 44.09 L36.18 43.91 Q37.97 43.02 37.07 41.23 L35.86 38.8 Q34.97 37.02 33.18 37.91 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.82 38.09 Q31.03 38.98 31.93 40.77 L33.14 43.2 Q34.03 44.98 35.82 44.09 L36.18 43.91 Q37.97 43.02 37.07 41.23 L35.86 38.8 Q34.97 37.02 33.18 37.91 Z" fill="#FF5263"/>
    </g>
    <g data-part="meter">
    <path class="sh" d="M11 4 H37 A6 6 0 0 1 43 10 V32 A6 6 0 0 1 37 38 H11 A6 6 0 0 1 5 32 V10 A6 6 0 0 1 11 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A6 6 0 0 1 43 10 V32 A6 6 0 0 1 37 38 H11 A6 6 0 0 1 5 32 V10 A6 6 0 0 1 11 4 Z" fill="#2FC274"/>
    <path d="M11 25 A13 13 0 0 1 37 25 Z" fill="#d1f2e0"/>
    <path d="M24 24.4 L30 16" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="31.6" r="2" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="probes">
    <path class="gap" d="M14.82 37.91 Q13.03 37.02 12.14 38.8 L10.93 41.23 Q10.03 43.02 11.82 43.91 L12.18 44.09 Q13.97 44.98 14.86 43.2 L16.07 40.77 Q16.97 38.98 15.18 38.09 Z"/>
    <path d="M14.82 37.91 Q13.03 37.02 12.14 38.8 L10.93 41.23 Q10.03 43.02 11.82 43.91 L12.18 44.09 Q13.97 44.98 14.86 43.2 L16.07 40.77 Q16.97 38.98 15.18 38.09 Z"/>
    <path class="gap" d="M32.82 38.09 Q31.03 38.98 31.93 40.77 L33.14 43.2 Q34.03 44.98 35.82 44.09 L36.18 43.91 Q37.97 43.02 37.07 41.23 L35.86 38.8 Q34.97 37.02 33.18 37.91 Z"/>
    <path d="M32.82 38.09 Q31.03 38.98 31.93 40.77 L33.14 43.2 Q34.03 44.98 35.82 44.09 L36.18 43.91 Q37.97 43.02 37.07 41.23 L35.86 38.8 Q34.97 37.02 33.18 37.91 Z"/>
    </g>
    <g data-part="meter">
    <path class="gap" d="M11 4 H37 A6 6 0 0 1 43 10 V32 A6 6 0 0 1 37 38 H11 A6 6 0 0 1 5 32 V10 A6 6 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A6 6 0 0 1 43 10 V32 A6 6 0 0 1 37 38 H11 A6 6 0 0 1 5 32 V10 A6 6 0 0 1 11 4 Z"/>
    <path class="ko" d="M11 25 A13 13 0 0 1 37 25 Z"/>
    <path class="ko" d="M24.09 24.47 Q25.23 25.28 26.04 24.14 L30.42 18.02 Q31.23 16.88 30.09 16.07 L29.91 15.93 Q28.77 15.12 27.96 16.26 L23.58 22.38 Q22.77 23.52 23.91 24.33 Z"/>
    <circle class="ko" cx="24" cy="31.6" r="2"/>
    </g>`,
  line: `
    <g data-part="probes">
    <path class="s ac" d="M14.82 37.91 Q13.03 37.02 12.14 38.8 L10.93 41.23 Q10.03 43.02 11.82 43.91 L12.18 44.09 Q13.97 44.98 14.86 43.2 L16.07 40.77 Q16.97 38.98 15.18 38.09 Z"/>
    <path class="s ac" d="M32.82 38.09 Q31.03 38.98 31.93 40.77 L33.14 43.2 Q34.03 44.98 35.82 44.09 L36.18 43.91 Q37.97 43.02 37.07 41.23 L35.86 38.8 Q34.97 37.02 33.18 37.91 Z"/>
    </g>
    <g data-part="meter">
    <path class="s" d="M11 4 H37 A6 6 0 0 1 43 10 V32 A6 6 0 0 1 37 38 H11 A6 6 0 0 1 5 32 V10 A6 6 0 0 1 11 4 Z"/>
    <path class="s lt" d="M11 25 A13 13 0 0 1 37 25 Z"/>
    <path d="M24 24.4 L30 16"/>
    <circle class="dot" cx="24" cy="31.6" r="1.7"/>
    </g>`,
  pen: { 0: "M15 38 L12 44", 1: "M33 38 L36 44", 2: [36.8, 7.4] },
  parts: { probes: null, meter: null },
  motion: [
    { verb: "press", part: "meter", depth: 1.8, sfx: "charge" },
    { verb: "slide", part: "probes", by: [0, 2], hold: 50, sfx: "none" },
  ],
};
