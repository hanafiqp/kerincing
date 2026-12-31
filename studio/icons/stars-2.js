// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stars-2", label: "Stars 2", group: "Numbers & rings", story: "2 stars light up", color: "#FFAE1F", accent: "#FF8F4A",
  body: "glass", size: 0.4,
  glass: { front: ["s1"], back: ["s2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="s1">
    <path class="sh" d="M13 12 L16.53 19.15 L24.41 20.29 L18.71 25.85 L20.05 33.71 L13 30 L5.95 33.71 L7.29 25.85 L1.59 20.29 L9.47 19.15 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M13 12 L16.53 19.15 L24.41 20.29 L18.71 25.85 L20.05 33.71 L13 30 L5.95 33.71 L7.29 25.85 L1.59 20.29 L9.47 19.15 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s2">
    <path class="sh" d="M35 12 L38.53 19.15 L46.41 20.29 L40.71 25.85 L42.05 33.71 L35 30 L27.95 33.71 L29.29 25.85 L23.59 20.29 L31.47 19.15 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M35 12 L38.53 19.15 L46.41 20.29 L40.71 25.85 L42.05 33.71 L35 30 L27.95 33.71 L29.29 25.85 L23.59 20.29 L31.47 19.15 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="s1">
    <path class="gap" d="M13 12 L16.53 19.15 L24.41 20.29 L18.71 25.85 L20.05 33.71 L13 30 L5.95 33.71 L7.29 25.85 L1.59 20.29 L9.47 19.15 Z"/>
    <path d="M13 12 L16.53 19.15 L24.41 20.29 L18.71 25.85 L20.05 33.71 L13 30 L5.95 33.71 L7.29 25.85 L1.59 20.29 L9.47 19.15 Z"/>
    </g>
    <g data-part="s2">
    <path class="gap" d="M35 12 L38.53 19.15 L46.41 20.29 L40.71 25.85 L42.05 33.71 L35 30 L27.95 33.71 L29.29 25.85 L23.59 20.29 L31.47 19.15 Z"/>
    <path d="M35 12 L38.53 19.15 L46.41 20.29 L40.71 25.85 L42.05 33.71 L35 30 L27.95 33.71 L29.29 25.85 L23.59 20.29 L31.47 19.15 Z"/>
    </g>`,
  line: `
    <g data-part="s1">
    <path class="s" d="M13 12 L16.53 19.15 L24.41 20.29 L18.71 25.85 L20.05 33.71 L13 30 L5.95 33.71 L7.29 25.85 L1.59 20.29 L9.47 19.15 Z"/>
    </g>
    <g data-part="s2">
    <path class="s ac" d="M35 12 L38.53 19.15 L46.41 20.29 L40.71 25.85 L42.05 33.71 L35 30 L27.95 33.71 L29.29 25.85 L23.59 20.29 L31.47 19.15 Z"/>
    </g>`,
  pen: { 0: [2, 6.2] },
  parts: { s1: null, s2: null },
  motion: [
    { verb: "pop", part: "s1", scale: 1.18, sfx: "sparkle", delay: 0 },
    { verb: "pop", part: "s2", scale: 1.18, sfx: "none", delay: 80 },
  ],
};
