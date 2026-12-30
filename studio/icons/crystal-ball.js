// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crystal-ball", label: "Crystal ball", group: "Games & toys", story: "Sees what's coming", color: "#8B5CF6", accent: "#FFBE2E",
  body: "glass", size: 1.4,
  glass: { front: ["ball"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12 36 H36 L40 44.4 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 36 H36 L40 44.4 H8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M7 20.4 A17 17 0 1 0 41 20.4 A17 17 0 1 0 7 20.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M7 20.4 A17 17 0 1 0 41 20.4 A17 17 0 1 0 7 20.4 Z" fill="#8B5CF6"/>
    <path d="M22 11.6 L24.17 16.01 L29.04 16.71 L25.52 20.14 L26.35 24.99 L22 22.7 L17.65 24.99 L18.48 20.14 L14.96 16.71 L19.83 16.01 Z" fill="#fff"/>
    <circle cx="30" cy="28" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M12 36 H36 L40 44.4 H8 Z"/>
    <path d="M12 36 H36 L40 44.4 H8 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M7 20.4 A17 17 0 1 0 41 20.4 A17 17 0 1 0 7 20.4 Z"/>
    <path d="M7 20.4 A17 17 0 1 0 41 20.4 A17 17 0 1 0 7 20.4 Z"/>
    <path class="ko" d="M22 11.6 L24.17 16.01 L29.04 16.71 L25.52 20.14 L26.35 24.99 L22 22.7 L17.65 24.99 L18.48 20.14 L14.96 16.71 L19.83 16.01 Z"/>
    <circle class="ko" cx="30" cy="28" r="1.7"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M12 36 H36 L40 44.4 H8 Z"/>
    </g>
    <g data-part="ball">
    <path class="s" d="M7 20.4 A17 17 0 1 0 41 20.4 A17 17 0 1 0 7 20.4 Z"/>
    <path class="s lt" d="M22 11.6 L24.17 16.01 L29.04 16.71 L25.52 20.14 L26.35 24.99 L22 22.7 L17.65 24.99 L18.48 20.14 L14.96 16.71 L19.83 16.01 Z"/>
    <circle class="dot" cx="30" cy="28" r="1.44"/>
    </g>`,
  pen: { 1: [59.6, 7.3] },
  parts: { base: null, ball: null },
  motion: [
    { verb: "pop", part: "ball", scale: 1.06, sfx: "sparkle", duration: 800 },
  ],
};
