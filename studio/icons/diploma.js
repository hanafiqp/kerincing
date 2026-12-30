// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "diploma", label: "Diploma", group: "School & office", story: "Unrolls with a ribbon", color: "#FFBE2E", accent: "#FF5263",
  body: "paper", size: 0.1,
  glass: { front: ["scroll"], back: ["ribbon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="scroll">
    <path class="sh" d="M8 8 H38 A5 5 0 0 1 43 13 V30 A5 5 0 0 1 38 35 H8 A4 4 0 0 1 5 31 V12 A4 4 0 0 1 8 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 8 H38 A5 5 0 0 1 43 13 V30 A5 5 0 0 1 38 35 H8 A4 4 0 0 1 5 31 V12 A4 4 0 0 1 8 8 Z" fill="#FFBE2E"/>
    <path d="M12 16 L34 16 M12 23 L24 23" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="ribbon">
    <path class="sh" d="M29 30 H39 V44.6 L34 40.6 L29 44.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M29 30 H39 V44.6 L34 40.6 L29 44.6 Z" fill="#FF5263"/>
    <path class="sh" d="M27.4 28 A6.6 6.6 0 1 0 40.6 28 A6.6 6.6 0 1 0 27.4 28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.4 28 A6.6 6.6 0 1 0 40.6 28 A6.6 6.6 0 1 0 27.4 28 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="scroll">
    <path class="gap" d="M8 8 H38 A5 5 0 0 1 43 13 V30 A5 5 0 0 1 38 35 H8 A4 4 0 0 1 5 31 V12 A4 4 0 0 1 8 8 Z"/>
    <path d="M8 8 H38 A5 5 0 0 1 43 13 V30 A5 5 0 0 1 38 35 H8 A4 4 0 0 1 5 31 V12 A4 4 0 0 1 8 8 Z"/>
    <path class="ko" d="M12 16.12 Q12 17.62 13.5 17.62 L32.5 17.62 Q34 17.62 34 16.12 L34 15.88 Q34 14.38 32.5 14.38 L13.5 14.38 Q12 14.38 12 15.88 Z"/>
    <path class="ko" d="M12 23.12 Q12 24.62 13.5 24.62 L22.5 24.62 Q24 24.62 24 23.12 L24 22.88 Q24 21.38 22.5 21.38 L13.5 21.38 Q12 21.38 12 22.88 Z"/>
    </g>
    <g data-part="ribbon">
    <path class="gap" d="M29 30 H39 V44.6 L34 40.6 L29 44.6 Z"/>
    <path d="M29 30 H39 V44.6 L34 40.6 L29 44.6 Z"/>
    <path class="gap" d="M27.4 28 A6.6 6.6 0 1 0 40.6 28 A6.6 6.6 0 1 0 27.4 28 Z"/>
    <path d="M27.4 28 A6.6 6.6 0 1 0 40.6 28 A6.6 6.6 0 1 0 27.4 28 Z"/>
    </g>`,
  line: `
    <g data-part="scroll">
    <path class="s" d="M8 8 H38 A5 5 0 0 1 43 13 V30 A5 5 0 0 1 38 35 H8 A4 4 0 0 1 5 31 V12 A4 4 0 0 1 8 8 Z"/>
    <path d="M12 16 L34 16 M12 23 L24 23"/>
    </g>
    <g data-part="ribbon">
    <path class="s ac" d="M29 30 H39 V44.6 L34 40.6 L29 44.6 Z"/>
    <path class="s ac" d="M27.4 28 A6.6 6.6 0 1 0 40.6 28 A6.6 6.6 0 1 0 27.4 28 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { scroll: null, ribbon: null },
  motion: [
    { verb: "slide", part: "scroll", by: [0, -2.4], hold: 50, sfx: "rustle" },
    { verb: "pop", part: "ribbon", scale: 1.2, sfx: "none", delay: 120 },
  ],
};
