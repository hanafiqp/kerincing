// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "medal-podium", label: "Medal podium", group: "Sports", story: "Gold in the middle", color: "#FFBE2E", accent: "#FF8A3D",
  body: "stone", size: 3,
  glass: { front: ["steps"], back: ["cup"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cup">
    <path class="sh" d="M24 1.4 L26.53 6.52 L32.18 7.34 L28.09 11.33 L29.05 16.96 L24 14.3 L18.95 16.96 L19.91 11.33 L15.82 7.34 L21.47 6.52 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 1.4 L26.53 6.52 L32.18 7.34 L28.09 11.33 L29.05 16.96 L24 14.3 L18.95 16.96 L19.91 11.33 L15.82 7.34 L21.47 6.52 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="steps">
    <path class="sh" d="M16.6 20 H31.4 V44.4 H16.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.6 20 H31.4 V44.4 H16.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3.6 29 H15 V44.4 H3.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.6 29 H15 V44.4 H3.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M33 33 H44.4 V44.4 H33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33 33 H44.4 V44.4 H33 Z" fill="#FFBE2E"/>
    <path d="M24 27 L24 35" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cup">
    <path class="gap" d="M24 1.4 L26.53 6.52 L32.18 7.34 L28.09 11.33 L29.05 16.96 L24 14.3 L18.95 16.96 L19.91 11.33 L15.82 7.34 L21.47 6.52 Z"/>
    <path d="M24 1.4 L26.53 6.52 L32.18 7.34 L28.09 11.33 L29.05 16.96 L24 14.3 L18.95 16.96 L19.91 11.33 L15.82 7.34 L21.47 6.52 Z"/>
    </g>
    <g data-part="steps">
    <path class="gap" d="M16.6 20 H31.4 V44.4 H16.6 Z"/>
    <path d="M16.6 20 H31.4 V44.4 H16.6 Z"/>
    <path class="gap" d="M3.6 29 H15 V44.4 H3.6 Z"/>
    <path d="M3.6 29 H15 V44.4 H3.6 Z"/>
    <path class="gap" d="M33 33 H44.4 V44.4 H33 Z"/>
    <path d="M33 33 H44.4 V44.4 H33 Z"/>
    <path class="ko" d="M23.86 27 Q22.16 27 22.16 28.7 L22.16 33.3 Q22.16 35 23.86 35 L24.14 35 Q25.84 35 25.84 33.3 L25.84 28.7 Q25.84 27 24.14 27 Z"/>
    </g>`,
  line: `
    <g data-part="cup">
    <path class="s ac" d="M24 1.4 L26.53 6.52 L32.18 7.34 L28.09 11.33 L29.05 16.96 L24 14.3 L18.95 16.96 L19.91 11.33 L15.82 7.34 L21.47 6.52 Z"/>
    </g>
    <g data-part="steps">
    <path class="s" d="M16.6 20 H31.4 V44.4 H16.6 Z"/>
    <path class="s" d="M3.6 29 H15 V44.4 H3.6 Z"/>
    <path class="s" d="M33 33 H44.4 V44.4 H33 Z"/>
    <path d="M24 27 L24 35"/>
    </g>`,
  pen: { 1: [17, 5.9], 2: [2.6, 5.6] },
  parts: { cup: null, steps: null },
  motion: [
    { verb: "pop", part: "cup", scale: 1.22, sfx: "brass" },
  ],
};
