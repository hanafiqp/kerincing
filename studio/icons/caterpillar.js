// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caterpillar", label: "Caterpillar", group: "Insects & small animals", story: "Inches along", color: "#7DC93A", accent: "#FF8A3D",
  body: "creature", size: 0.1,
  glass: { front: ["body", "head"], back: ["feet", "horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="feet">
    <path class="sh" d="M9.1 38 A1.9 1.9 0 0 1 12.9 38 L12.9 42 A1.9 1.9 0 0 1 9.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9.1 38 A1.9 1.9 0 0 1 12.9 38 L12.9 42 A1.9 1.9 0 0 1 9.1 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M18.1 36 A1.9 1.9 0 0 1 21.9 36 L21.9 42 A1.9 1.9 0 0 1 18.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.1 36 A1.9 1.9 0 0 1 21.9 36 L21.9 42 A1.9 1.9 0 0 1 18.1 42 Z" fill="#FF8A3D"/>
    <path class="sh" d="M27.1 38 A1.9 1.9 0 0 1 30.9 38 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27.1 38 A1.9 1.9 0 0 1 30.9 38 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M3 31.4 A7 7 0 1 0 17 31.4 A7 7 0 1 0 3 31.4 Z" fill="#619a37" transform="translate(0 1.6)"/>
    <path d="M3 31.4 A7 7 0 1 0 17 31.4 A7 7 0 1 0 3 31.4 Z" fill="#7DC93A"/>
    <path class="sh" d="M12.6 27.4 A7.4 7.4 0 1 0 27.4 27.4 A7.4 7.4 0 1 0 12.6 27.4 Z" fill="#619a37" transform="translate(0 1.6)"/>
    <path d="M12.6 27.4 A7.4 7.4 0 1 0 27.4 27.4 A7.4 7.4 0 1 0 12.6 27.4 Z" fill="#7DC93A"/>
    <path class="sh" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z" fill="#619a37" transform="translate(0 1.6)"/>
    <path d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z" fill="#7DC93A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M29 19.4 A8 8 0 1 0 45 19.4 A8 8 0 1 0 29 19.4 Z" fill="#619a37" transform="translate(0 1.6)"/>
    <path d="M29 19.4 A8 8 0 1 0 45 19.4 A8 8 0 1 0 29 19.4 Z" fill="#7DC93A"/>
    <circle cx="35" cy="18" r="1.7" fill="#619a37"/>
    <circle cx="40" cy="18" r="1.7" fill="#619a37"/>
    </g>
    <g data-part="horns">
    <path class="sh" d="M35.64 9.27 A1.8 1.8 0 0 1 32.36 10.73 L29.96 5.33 A1.8 1.8 0 0 1 33.24 3.87 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M35.64 9.27 A1.8 1.8 0 0 1 32.36 10.73 L29.96 5.33 A1.8 1.8 0 0 1 33.24 3.87 Z" fill="#FF8A3D"/>
    <path class="sh" d="M41.64 10.73 A1.8 1.8 0 0 1 38.36 9.27 L40.76 3.87 A1.8 1.8 0 0 1 44.04 5.33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M41.64 10.73 A1.8 1.8 0 0 1 38.36 9.27 L40.76 3.87 A1.8 1.8 0 0 1 44.04 5.33 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="feet">
    <path class="gap" d="M9.1 38 A1.9 1.9 0 0 1 12.9 38 L12.9 42 A1.9 1.9 0 0 1 9.1 42 Z"/>
    <path d="M9.1 38 A1.9 1.9 0 0 1 12.9 38 L12.9 42 A1.9 1.9 0 0 1 9.1 42 Z"/>
    <path class="gap" d="M18.1 36 A1.9 1.9 0 0 1 21.9 36 L21.9 42 A1.9 1.9 0 0 1 18.1 42 Z"/>
    <path d="M18.1 36 A1.9 1.9 0 0 1 21.9 36 L21.9 42 A1.9 1.9 0 0 1 18.1 42 Z"/>
    <path class="gap" d="M27.1 38 A1.9 1.9 0 0 1 30.9 38 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    <path d="M27.1 38 A1.9 1.9 0 0 1 30.9 38 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M3 31.4 A7 7 0 1 0 17 31.4 A7 7 0 1 0 3 31.4 Z"/>
    <path d="M3 31.4 A7 7 0 1 0 17 31.4 A7 7 0 1 0 3 31.4 Z"/>
    <path class="gap" d="M12.6 27.4 A7.4 7.4 0 1 0 27.4 27.4 A7.4 7.4 0 1 0 12.6 27.4 Z"/>
    <path d="M12.6 27.4 A7.4 7.4 0 1 0 27.4 27.4 A7.4 7.4 0 1 0 12.6 27.4 Z"/>
    <path class="gap" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    <path d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M29 19.4 A8 8 0 1 0 45 19.4 A8 8 0 1 0 29 19.4 Z"/>
    <path d="M29 19.4 A8 8 0 1 0 45 19.4 A8 8 0 1 0 29 19.4 Z"/>
    <circle class="ko" cx="35" cy="18" r="1.7"/>
    <circle class="ko" cx="40" cy="18" r="1.7"/>
    </g>
    <g data-part="horns">
    <path class="gap" d="M35.64 9.27 A1.8 1.8 0 0 1 32.36 10.73 L29.96 5.33 A1.8 1.8 0 0 1 33.24 3.87 Z"/>
    <path d="M35.64 9.27 A1.8 1.8 0 0 1 32.36 10.73 L29.96 5.33 A1.8 1.8 0 0 1 33.24 3.87 Z"/>
    <path class="gap" d="M41.64 10.73 A1.8 1.8 0 0 1 38.36 9.27 L40.76 3.87 A1.8 1.8 0 0 1 44.04 5.33 Z"/>
    <path d="M41.64 10.73 A1.8 1.8 0 0 1 38.36 9.27 L40.76 3.87 A1.8 1.8 0 0 1 44.04 5.33 Z"/>
    </g>`,
  line: `
    <g data-part="feet">
    <path class="s ac" d="M9.1 38 A1.9 1.9 0 0 1 12.9 38 L12.9 42 A1.9 1.9 0 0 1 9.1 42 Z"/>
    <path class="s ac" d="M18.1 36 A1.9 1.9 0 0 1 21.9 36 L21.9 42 A1.9 1.9 0 0 1 18.1 42 Z"/>
    <path class="s ac" d="M27.1 38 A1.9 1.9 0 0 1 30.9 38 L30.9 42 A1.9 1.9 0 0 1 27.1 42 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M3 31.4 A7 7 0 1 0 17 31.4 A7 7 0 1 0 3 31.4 Z"/>
    <path class="s" d="M12.6 27.4 A7.4 7.4 0 1 0 27.4 27.4 A7.4 7.4 0 1 0 12.6 27.4 Z"/>
    <path class="s" d="M22.6 30 A7.4 7.4 0 1 0 37.4 30 A7.4 7.4 0 1 0 22.6 30 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M29 19.4 A8 8 0 1 0 45 19.4 A8 8 0 1 0 29 19.4 Z"/>
    <circle class="dot" cx="35" cy="18" r="1.44"/>
    <circle class="dot" cx="40" cy="18" r="1.44"/>
    </g>
    <g data-part="horns">
    <path class="s ac" d="M35.64 9.27 A1.8 1.8 0 0 1 32.36 10.73 L29.96 5.33 A1.8 1.8 0 0 1 33.24 3.87 Z"/>
    <path class="s ac" d="M41.64 10.73 A1.8 1.8 0 0 1 38.36 9.27 L40.76 3.87 A1.8 1.8 0 0 1 44.04 5.33 Z"/>
    </g>`,
  pen: { 0: "M11 37.6 L11 42.4", 1: "M20 35.6 L20 42.4", 2: "M29 37.6 L29 42.4", 4: [32.6, 6.2], 6: [18.8, 6.2], 9: "M34.12 10.27 L31.48 4.33", 10: "M39.88 10.27 L42.52 4.33" },
  parts: { feet: null, body: null, head: null, horns: null },
  motion: [
    { verb: "slide", part: "body", by: [0, -3.4], hold: 50, sfx: "squish" },
    { verb: "slide", part: "head", by: [2.4, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
