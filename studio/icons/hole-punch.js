// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hole-punch", label: "Hole punch", group: "School & office", story: "Two neat holes", color: "#8B5CF6", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  glass: { front: ["base"], back: ["lever"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lever">
    <path class="sh" d="M7.84 18.7 L36.4 12.63 A3.4 3.4 -12 0 1 40.44 15.25 L40.89 17.4 A3.4 3.4 -12 0 1 38.28 21.43 L9.71 27.5 A3.4 3.4 -12 0 1 5.68 24.89 L5.22 22.73 A3.4 3.4 -12 0 1 7.84 18.7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.84 18.7 L36.4 12.63 A3.4 3.4 -12 0 1 40.44 15.25 L40.89 17.4 A3.4 3.4 -12 0 1 38.28 21.43 L9.71 27.5 A3.4 3.4 -12 0 1 5.68 24.89 L5.22 22.73 A3.4 3.4 -12 0 1 7.84 18.7 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M5 24 H41 A3 3 0 0 1 44 27 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V25 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5 24 H41 A3 3 0 0 1 44 27 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V25 Z" fill="#8B5CF6"/>
    <circle cx="15" cy="31.6" r="2.6" fill="#fff"/>
    <circle cx="31" cy="31.6" r="2.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lever">
    <path class="gap" d="M7.84 18.7 L36.4 12.63 A3.4 3.4 -12 0 1 40.44 15.25 L40.89 17.4 A3.4 3.4 -12 0 1 38.28 21.43 L9.71 27.5 A3.4 3.4 -12 0 1 5.68 24.89 L5.22 22.73 A3.4 3.4 -12 0 1 7.84 18.7 Z"/>
    <path d="M7.84 18.7 L36.4 12.63 A3.4 3.4 -12 0 1 40.44 15.25 L40.89 17.4 A3.4 3.4 -12 0 1 38.28 21.43 L9.71 27.5 A3.4 3.4 -12 0 1 5.68 24.89 L5.22 22.73 A3.4 3.4 -12 0 1 7.84 18.7 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M5 24 H41 A3 3 0 0 1 44 27 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V25 Z"/>
    <path d="M5 24 H41 A3 3 0 0 1 44 27 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V25 Z"/>
    <circle class="ko" cx="15" cy="31.6" r="2.6"/>
    <circle class="ko" cx="31" cy="31.6" r="2.6"/>
    </g>`,
  line: `
    <g data-part="lever">
    <path class="s ac" d="M7.84 18.7 L36.4 12.63 A3.4 3.4 -12 0 1 40.44 15.25 L40.89 17.4 A3.4 3.4 -12 0 1 38.28 21.43 L9.71 27.5 A3.4 3.4 -12 0 1 5.68 24.89 L5.22 22.73 A3.4 3.4 -12 0 1 7.84 18.7 Z"/>
    </g>
    <g data-part="base">
    <path class="s" d="M5 24 H41 A3 3 0 0 1 44 27 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V25 Z"/>
    <circle class="dot" cx="15" cy="31.6" r="2.21"/>
    <circle class="dot" cx="31" cy="31.6" r="2.21"/>
    </g>`,
  pen: { 0: [21.2, 6.2], 1: [40.4, 7.3] },
  parts: { lever: null, base: null },
  motion: [
    { verb: "ring", part: "lever", pivot: [40, 22], amp: -10, cycles: 1, tone: "none", sfx: "click" },
  ],
};
