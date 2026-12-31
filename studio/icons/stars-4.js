// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stars-4", label: "Stars 4", group: "Numbers & rings", story: "4 stars light up", color: "#FFAE1F", accent: "#FF8F4A",
  body: "glass", size: 0.4,
  glass: { front: ["s1", "s3"], back: ["s2", "s4"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="s1">
    <path class="sh" d="M13 2 L16.23 8.55 L23.46 9.6 L18.23 14.7 L19.47 21.9 L13 18.5 L6.53 21.9 L7.77 14.7 L2.54 9.6 L9.77 8.55 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M13 2 L16.23 8.55 L23.46 9.6 L18.23 14.7 L19.47 21.9 L13 18.5 L6.53 21.9 L7.77 14.7 L2.54 9.6 L9.77 8.55 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s2">
    <path class="sh" d="M35 2 L38.23 8.55 L45.46 9.6 L40.23 14.7 L41.47 21.9 L35 18.5 L28.53 21.9 L29.77 14.7 L24.54 9.6 L31.77 8.55 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M35 2 L38.23 8.55 L45.46 9.6 L40.23 14.7 L41.47 21.9 L35 18.5 L28.53 21.9 L29.77 14.7 L24.54 9.6 L31.77 8.55 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="s3">
    <path class="sh" d="M13 25 L16.23 31.55 L23.46 32.6 L18.23 37.7 L19.47 44.9 L13 41.5 L6.53 44.9 L7.77 37.7 L2.54 32.6 L9.77 31.55 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M13 25 L16.23 31.55 L23.46 32.6 L18.23 37.7 L19.47 44.9 L13 41.5 L6.53 44.9 L7.77 37.7 L2.54 32.6 L9.77 31.55 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s4">
    <path class="sh" d="M35 25 L38.23 31.55 L45.46 32.6 L40.23 37.7 L41.47 44.9 L35 41.5 L28.53 44.9 L29.77 37.7 L24.54 32.6 L31.77 31.55 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M35 25 L38.23 31.55 L45.46 32.6 L40.23 37.7 L41.47 44.9 L35 41.5 L28.53 44.9 L29.77 37.7 L24.54 32.6 L31.77 31.55 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="s1">
    <path class="gap" d="M13 2 L16.23 8.55 L23.46 9.6 L18.23 14.7 L19.47 21.9 L13 18.5 L6.53 21.9 L7.77 14.7 L2.54 9.6 L9.77 8.55 Z"/>
    <path d="M13 2 L16.23 8.55 L23.46 9.6 L18.23 14.7 L19.47 21.9 L13 18.5 L6.53 21.9 L7.77 14.7 L2.54 9.6 L9.77 8.55 Z"/>
    </g>
    <g data-part="s2">
    <path class="gap" d="M35 2 L38.23 8.55 L45.46 9.6 L40.23 14.7 L41.47 21.9 L35 18.5 L28.53 21.9 L29.77 14.7 L24.54 9.6 L31.77 8.55 Z"/>
    <path d="M35 2 L38.23 8.55 L45.46 9.6 L40.23 14.7 L41.47 21.9 L35 18.5 L28.53 21.9 L29.77 14.7 L24.54 9.6 L31.77 8.55 Z"/>
    </g>
    <g data-part="s3">
    <path class="gap" d="M13 25 L16.23 31.55 L23.46 32.6 L18.23 37.7 L19.47 44.9 L13 41.5 L6.53 44.9 L7.77 37.7 L2.54 32.6 L9.77 31.55 Z"/>
    <path d="M13 25 L16.23 31.55 L23.46 32.6 L18.23 37.7 L19.47 44.9 L13 41.5 L6.53 44.9 L7.77 37.7 L2.54 32.6 L9.77 31.55 Z"/>
    </g>
    <g data-part="s4">
    <path class="gap" d="M35 25 L38.23 31.55 L45.46 32.6 L40.23 37.7 L41.47 44.9 L35 41.5 L28.53 44.9 L29.77 37.7 L24.54 32.6 L31.77 31.55 Z"/>
    <path d="M35 25 L38.23 31.55 L45.46 32.6 L40.23 37.7 L41.47 44.9 L35 41.5 L28.53 44.9 L29.77 37.7 L24.54 32.6 L31.77 31.55 Z"/>
    </g>`,
  line: `
    <g data-part="s1">
    <path class="s" d="M13 2 L16.23 8.55 L23.46 9.6 L18.23 14.7 L19.47 21.9 L13 18.5 L6.53 21.9 L7.77 14.7 L2.54 9.6 L9.77 8.55 Z"/>
    </g>
    <g data-part="s2">
    <path class="s ac" d="M35 2 L38.23 8.55 L45.46 9.6 L40.23 14.7 L41.47 21.9 L35 18.5 L28.53 21.9 L29.77 14.7 L24.54 9.6 L31.77 8.55 Z"/>
    </g>
    <g data-part="s3">
    <path class="s" d="M13 25 L16.23 31.55 L23.46 32.6 L18.23 37.7 L19.47 44.9 L13 41.5 L6.53 44.9 L7.77 37.7 L2.54 32.6 L9.77 31.55 Z"/>
    </g>
    <g data-part="s4">
    <path class="s ac" d="M35 25 L38.23 31.55 L45.46 32.6 L40.23 37.7 L41.47 44.9 L35 41.5 L28.53 44.9 L29.77 37.7 L24.54 32.6 L31.77 31.55 Z"/>
    </g>`,
  pen: { 0: [4.4, 6.2] },
  parts: { s1: null, s2: null, s3: null, s4: null },
  motion: [
    { verb: "pop", part: "s1", scale: 1.18, sfx: "sparkle", delay: 0 },
    { verb: "pop", part: "s2", scale: 1.18, sfx: "none", delay: 80 },
    { verb: "pop", part: "s3", scale: 1.18, sfx: "none", delay: 160 },
    { verb: "pop", part: "s4", scale: 1.18, sfx: "none", delay: 240 },
  ],
};
