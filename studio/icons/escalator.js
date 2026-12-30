// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "escalator", label: "Escalator", group: "Buildings", story: "Carries you up", color: "#4A90FF", accent: "#FF8A3D",
  body: "metal", size: 4,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M3.6 38 A5.4 5.4 0 0 1 9 32.6 H13 L30 14 H39 A5.4 5.4 0 0 1 39 24.8 H35 L18 43.4 H9 A5.4 5.4 0 0 1 3.6 38 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 38 A5.4 5.4 0 0 1 9 32.6 H13 L30 14 H39 A5.4 5.4 0 0 1 39 24.8 H35 L18 43.4 H9 A5.4 5.4 0 0 1 3.6 38 Z" fill="#4A90FF"/>
    <path d="M13 38 L19 32.6 M25 26 L31 19.6" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M12 8.6 A5 5 0 1 0 22 8.6 A5 5 0 1 0 12 8.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 8.6 A5 5 0 1 0 22 8.6 A5 5 0 1 0 12 8.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M12 27 V20 A5 5 0 0 1 22 20 V22 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 27 V20 A5 5 0 0 1 22 20 V22 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M3.6 38 A5.4 5.4 0 0 1 9 32.6 H13 L30 14 H39 A5.4 5.4 0 0 1 39 24.8 H35 L18 43.4 H9 A5.4 5.4 0 0 1 3.6 38 Z"/>
    <path d="M3.6 38 A5.4 5.4 0 0 1 9 32.6 H13 L30 14 H39 A5.4 5.4 0 0 1 39 24.8 H35 L18 43.4 H9 A5.4 5.4 0 0 1 3.6 38 Z"/>
    <path class="ko" d="M13.07 38.08 Q13.94 39.04 14.91 38.17 L18.97 34.51 Q19.94 33.64 19.07 32.68 L18.93 32.52 Q18.06 31.56 17.09 32.43 L13.03 36.09 Q12.06 36.96 12.93 37.92 Z"/>
    <path class="ko" d="M25.08 26.07 Q26.02 26.96 26.91 26.01 L31.14 21.51 Q32.02 20.56 31.08 19.67 L30.92 19.53 Q29.98 18.64 29.09 19.59 L24.86 24.09 Q23.98 25.04 24.92 25.93 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M12 8.6 A5 5 0 1 0 22 8.6 A5 5 0 1 0 12 8.6 Z"/>
    <path d="M12 8.6 A5 5 0 1 0 22 8.6 A5 5 0 1 0 12 8.6 Z"/>
    <path class="gap" d="M12 27 V20 A5 5 0 0 1 22 20 V22 Z"/>
    <path d="M12 27 V20 A5 5 0 0 1 22 20 V22 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M3.6 38 A5.4 5.4 0 0 1 9 32.6 H13 L30 14 H39 A5.4 5.4 0 0 1 39 24.8 H35 L18 43.4 H9 A5.4 5.4 0 0 1 3.6 38 Z"/>
    <path d="M13 38 L19 32.6 M25 26 L31 19.6"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M12 8.6 A5 5 0 1 0 22 8.6 A5 5 0 1 0 12 8.6 Z"/>
    <path class="s ac" d="M12 27 V20 A5 5 0 0 1 22 20 V22 Z"/>
    </g>`,
  pen: { 0: [69.8, 7.4] },
  parts: { body: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [2.4, -2.4], hold: 50, sfx: "motor" },
  ],
};
