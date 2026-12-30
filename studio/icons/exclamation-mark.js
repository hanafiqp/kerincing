// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "exclamation-mark", label: "Exclamation mark", group: "Basics", story: "Jumps up in alarm", color: "#FF8A3D",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M17.74 7.59 Q17.4 3.6 21.4 3.6 L26.6 3.6 Q30.6 3.6 30.26 7.59 L28.74 25.41 Q28.4 29.4 24.4 29.4 L23.6 29.4 Q19.6 29.4 19.26 25.41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.74 7.59 Q17.4 3.6 21.4 3.6 L26.6 3.6 Q30.6 3.6 30.26 7.59 L28.74 25.41 Q28.4 29.4 24.4 29.4 L23.6 29.4 Q19.6 29.4 19.26 25.41 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="dot">
    <path class="sh" d="M18.4 39.4 A5.6 5.6 0 1 0 29.6 39.4 A5.6 5.6 0 1 0 18.4 39.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.4 39.4 A5.6 5.6 0 1 0 29.6 39.4 A5.6 5.6 0 1 0 18.4 39.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M17.74 7.59 Q17.4 3.6 21.4 3.6 L26.6 3.6 Q30.6 3.6 30.26 7.59 L28.74 25.41 Q28.4 29.4 24.4 29.4 L23.6 29.4 Q19.6 29.4 19.26 25.41 Z"/>
    <path d="M17.74 7.59 Q17.4 3.6 21.4 3.6 L26.6 3.6 Q30.6 3.6 30.26 7.59 L28.74 25.41 Q28.4 29.4 24.4 29.4 L23.6 29.4 Q19.6 29.4 19.26 25.41 Z"/>
    </g>
    <g data-part="dot">
    <path class="gap" d="M18.4 39.4 A5.6 5.6 0 1 0 29.6 39.4 A5.6 5.6 0 1 0 18.4 39.4 Z"/>
    <path d="M18.4 39.4 A5.6 5.6 0 1 0 29.6 39.4 A5.6 5.6 0 1 0 18.4 39.4 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M17.74 7.59 Q17.4 3.6 21.4 3.6 L26.6 3.6 Q30.6 3.6 30.26 7.59 L28.74 25.41 Q28.4 29.4 24.4 29.4 L23.6 29.4 Q19.6 29.4 19.26 25.41 Z"/>
    </g>
    <g data-part="dot">
    <path class="s" d="M18.4 39.4 A5.6 5.6 0 1 0 29.6 39.4 A5.6 5.6 0 1 0 18.4 39.4 Z"/>
    </g>`,
  pen: { 0: "M24 5.5 V27.5" },
  parts: { sign: null, dot: null },
  motion: [
    { verb: "slide", part: "sign", by: [0, -3], hold: 50, sfx: "alert" },
    { verb: "pop", part: "dot", scale: 1.25, delay: 120, sfx: "none" },
  ],
};
