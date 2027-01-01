// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tooltip", label: "Tooltip", group: "UI parts", story: "Psst, this button saves", color: "#26315C", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["tip"], back: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tip">
    <path class="sh" d="M8 4 H40 A5 5 0 0 1 45 9 V20 A5 5 0 0 1 40 25 H30 L24 31.4 L18 25 H8 A5 5 0 0 1 3 20 V9 A5 5 0 0 1 8 4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 A5 5 0 0 1 45 9 V20 A5 5 0 0 1 40 25 H30 L24 31.4 L18 25 H8 A5 5 0 0 1 3 20 V9 A5 5 0 0 1 8 4 Z" fill="#26315C"/>
    <path d="M11 11 L37 11 M11 18 L26 18" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M17 35 H31 A4 4 0 0 1 35 39 V41 A4 4 0 0 1 31 45 H17 A4 4 0 0 1 13 41 V39 A4 4 0 0 1 17 35 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 35 H31 A4 4 0 0 1 35 39 V41 A4 4 0 0 1 31 45 H17 A4 4 0 0 1 13 41 V39 A4 4 0 0 1 17 35 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tip">
    <path class="gap" d="M8 4 H40 A5 5 0 0 1 45 9 V20 A5 5 0 0 1 40 25 H30 L24 31.4 L18 25 H8 A5 5 0 0 1 3 20 V9 A5 5 0 0 1 8 4 Z"/>
    <path d="M8 4 H40 A5 5 0 0 1 45 9 V20 A5 5 0 0 1 40 25 H30 L24 31.4 L18 25 H8 A5 5 0 0 1 3 20 V9 A5 5 0 0 1 8 4 Z"/>
    <path class="ko" d="M11 11.14 Q11 12.84 12.7 12.84 L35.3 12.84 Q37 12.84 37 11.14 L37 10.86 Q37 9.16 35.3 9.16 L12.7 9.16 Q11 9.16 11 10.86 Z"/>
    <path class="ko" d="M11 18.14 Q11 19.84 12.7 19.84 L24.3 19.84 Q26 19.84 26 18.14 L26 17.86 Q26 16.16 24.3 16.16 L12.7 16.16 Q11 16.16 11 17.86 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M17 35 H31 A4 4 0 0 1 35 39 V41 A4 4 0 0 1 31 45 H17 A4 4 0 0 1 13 41 V39 A4 4 0 0 1 17 35 Z"/>
    <path d="M17 35 H31 A4 4 0 0 1 35 39 V41 A4 4 0 0 1 31 45 H17 A4 4 0 0 1 13 41 V39 A4 4 0 0 1 17 35 Z"/>
    </g>`,
  line: `
    <g data-part="tip">
    <path class="s" d="M8 4 H40 A5 5 0 0 1 45 9 V20 A5 5 0 0 1 40 25 H30 L24 31.4 L18 25 H8 A5 5 0 0 1 3 20 V9 A5 5 0 0 1 8 4 Z"/>
    <path d="M11 11 L37 11 M11 18 L26 18"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M17 35 H31 A4 4 0 0 1 35 39 V41 A4 4 0 0 1 31 45 H17 A4 4 0 0 1 13 41 V39 A4 4 0 0 1 17 35 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { tip: null, button: null },
  motion: [
    { verb: "pop", part: "tip", scale: 1.1, sfx: "ping", origin: "50% 100%" },
  ],
};
