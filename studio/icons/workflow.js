// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "workflow", label: "Workflow", group: "Plans & scans", story: "One step wakes the next", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.6,
  glass: { front: ["first"], back: ["wire", "next"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wire">
    <path class="sh" d="M13.6 18 Q11.8 18 11.8 19.8 L11.8 31.2 Q11.8 36.2 16.8 36.2 L28.2 36.2 Q30 36.2 30 34.4 L30 33.6 Q30 31.8 28.2 31.8 L21.2 31.8 Q16.2 31.8 16.2 26.8 L16.2 19.8 Q16.2 18 14.4 18 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M13.6 18 Q11.8 18 11.8 19.8 L11.8 31.2 Q11.8 36.2 16.8 36.2 L28.2 36.2 Q30 36.2 30 34.4 L30 33.6 Q30 31.8 28.2 31.8 L21.2 31.8 Q16.2 31.8 16.2 26.8 L16.2 19.8 Q16.2 18 14.4 18 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="first">
    <path class="sh" d="M7.4 3.6 H19.6 A4.4 4.4 0 0 1 24 8 V16.2 A4.4 4.4 0 0 1 19.6 20.6 H7.4 A4.4 4.4 0 0 1 3 16.2 V8 A4.4 4.4 0 0 1 7.4 3.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M7.4 3.6 H19.6 A4.4 4.4 0 0 1 24 8 V16.2 A4.4 4.4 0 0 1 19.6 20.6 H7.4 A4.4 4.4 0 0 1 3 16.2 V8 A4.4 4.4 0 0 1 7.4 3.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="next">
    <path class="sh" d="M29.4 27 H40.6 A4.4 4.4 0 0 1 45 31.4 V39.6 A4.4 4.4 0 0 1 40.6 44 H29.4 A4.4 4.4 0 0 1 25 39.6 V31.4 A4.4 4.4 0 0 1 29.4 27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.4 27 H40.6 A4.4 4.4 0 0 1 45 31.4 V39.6 A4.4 4.4 0 0 1 40.6 44 H29.4 A4.4 4.4 0 0 1 25 39.6 V31.4 A4.4 4.4 0 0 1 29.4 27 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wire">
    <path class="gap" d="M13.6 18 Q11.8 18 11.8 19.8 L11.8 31.2 Q11.8 36.2 16.8 36.2 L28.2 36.2 Q30 36.2 30 34.4 L30 33.6 Q30 31.8 28.2 31.8 L21.2 31.8 Q16.2 31.8 16.2 26.8 L16.2 19.8 Q16.2 18 14.4 18 Z"/>
    <path d="M13.6 18 Q11.8 18 11.8 19.8 L11.8 31.2 Q11.8 36.2 16.8 36.2 L28.2 36.2 Q30 36.2 30 34.4 L30 33.6 Q30 31.8 28.2 31.8 L21.2 31.8 Q16.2 31.8 16.2 26.8 L16.2 19.8 Q16.2 18 14.4 18 Z"/>
    </g>
    <g data-part="first">
    <path class="gap" d="M7.4 3.6 H19.6 A4.4 4.4 0 0 1 24 8 V16.2 A4.4 4.4 0 0 1 19.6 20.6 H7.4 A4.4 4.4 0 0 1 3 16.2 V8 A4.4 4.4 0 0 1 7.4 3.6 Z"/>
    <path d="M7.4 3.6 H19.6 A4.4 4.4 0 0 1 24 8 V16.2 A4.4 4.4 0 0 1 19.6 20.6 H7.4 A4.4 4.4 0 0 1 3 16.2 V8 A4.4 4.4 0 0 1 7.4 3.6 Z"/>
    </g>
    <g data-part="next">
    <path class="gap" d="M29.4 27 H40.6 A4.4 4.4 0 0 1 45 31.4 V39.6 A4.4 4.4 0 0 1 40.6 44 H29.4 A4.4 4.4 0 0 1 25 39.6 V31.4 A4.4 4.4 0 0 1 29.4 27 Z"/>
    <path d="M29.4 27 H40.6 A4.4 4.4 0 0 1 45 31.4 V39.6 A4.4 4.4 0 0 1 40.6 44 H29.4 A4.4 4.4 0 0 1 25 39.6 V31.4 A4.4 4.4 0 0 1 29.4 27 Z"/>
    </g>`,
  line: `
    <g data-part="wire">
    <path class="s ac" d="M13.6 18 Q11.8 18 11.8 19.8 L11.8 31.2 Q11.8 36.2 16.8 36.2 L28.2 36.2 Q30 36.2 30 34.4 L30 33.6 Q30 31.8 28.2 31.8 L21.2 31.8 Q16.2 31.8 16.2 26.8 L16.2 19.8 Q16.2 18 14.4 18 Z"/>
    </g>
    <g data-part="first">
    <path class="s" d="M7.4 3.6 H19.6 A4.4 4.4 0 0 1 24 8 V16.2 A4.4 4.4 0 0 1 19.6 20.6 H7.4 A4.4 4.4 0 0 1 3 16.2 V8 A4.4 4.4 0 0 1 7.4 3.6 Z"/>
    </g>
    <g data-part="next">
    <path class="s ac" d="M29.4 27 H40.6 A4.4 4.4 0 0 1 45 31.4 V39.6 A4.4 4.4 0 0 1 40.6 44 H29.4 A4.4 4.4 0 0 1 25 39.6 V31.4 A4.4 4.4 0 0 1 29.4 27 Z"/>
    </g>`,
  pen: { 0: "M14 18 L14 28 Q14 34 20 34 L30 34", 1: [18.2, 6.2], 2: [17, 6.2] },
  parts: { wire: null, first: null, next: null },
  motion: [
    { verb: "press", part: "first", depth: 2, sfx: "click" },
    { verb: "pop", part: "next", scale: 1.1, sfx: "connect", delay: 160 },
  ],
};
