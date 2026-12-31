// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tiki-torch", label: "Tiki torch", group: "Play & wonders", story: "Lights the path", color: "#C98A3A", accent: "#FF8A3D",
  body: "wood", size: 0.8,
  glass: { front: ["torch"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M24 2 C30 7 32 11 30 15 C29 18.6 19 18.6 18 15 C16 11 21 9 24 2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 2 C30 7 32 11 30 15 C29 18.6 19 18.6 18 15 C16 11 21 9 24 2 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="torch">
    <path class="sh" d="M15 18 H33 L29 29 H19 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M15 18 H33 L29 29 H19 Z" fill="#C98A3A"/>
    <path class="sh" d="M23 28 H25 A2 2 0 0 1 27 30 V43 A2 2 0 0 1 25 45 H23 A2 2 0 0 1 21 43 V30 A2 2 0 0 1 23 28 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23 28 H25 A2 2 0 0 1 27 30 V43 A2 2 0 0 1 25 45 H23 A2 2 0 0 1 21 43 V30 A2 2 0 0 1 23 28 Z" fill="#C98A3A"/>
    <path d="M20 22 L28 25" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M24 2 C30 7 32 11 30 15 C29 18.6 19 18.6 18 15 C16 11 21 9 24 2 Z"/>
    <path d="M24 2 C30 7 32 11 30 15 C29 18.6 19 18.6 18 15 C16 11 21 9 24 2 Z"/>
    </g>
    <g data-part="torch">
    <path class="gap" d="M15 18 H33 L29 29 H19 Z"/>
    <path d="M15 18 H33 L29 29 H19 Z"/>
    <path class="gap" d="M23 28 H25 A2 2 0 0 1 27 30 V43 A2 2 0 0 1 25 45 H23 A2 2 0 0 1 21 43 V30 A2 2 0 0 1 23 28 Z"/>
    <path d="M23 28 H25 A2 2 0 0 1 27 30 V43 A2 2 0 0 1 25 45 H23 A2 2 0 0 1 21 43 V30 A2 2 0 0 1 23 28 Z"/>
    <path class="ko" d="M19.96 22.1 Q19.47 23.42 20.78 23.91 L26.16 25.92 Q27.47 26.42 27.96 25.1 L28.04 24.9 Q28.53 23.58 27.22 23.09 L21.84 21.08 Q20.53 20.58 20.04 21.9 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M24 2 C30 7 32 11 30 15 C29 18.6 19 18.6 18 15 C16 11 21 9 24 2 Z"/>
    </g>
    <g data-part="torch">
    <path class="s" d="M15 18 H33 L29 29 H19 Z"/>
    <path class="s" d="M23 28 H25 A2 2 0 0 1 27 30 V43 A2 2 0 0 1 25 45 H23 A2 2 0 0 1 21 43 V30 A2 2 0 0 1 23 28 Z"/>
    <path d="M20 22 L28 25"/>
    </g>`,
  pen: { 0: [2, 6.2], 2: "M24 29.3 L24 43.7" },
  parts: { flame: null, torch: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.14, sfx: "fire" },
  ],
};
