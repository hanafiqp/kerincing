// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stars-3", label: "Stars 3", group: "Numbers & rings", story: "3 stars light up", color: "#FFAE1F", accent: "#FF8F4A",
  body: "glass", size: 0.4,
  glass: { front: ["s1", "s3"], back: ["s2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="s1">
    <path class="sh" d="M24 2.2 L27.35 8.99 L34.84 10.08 L29.42 15.36 L30.7 22.82 L24 19.3 L17.3 22.82 L18.58 15.36 L13.16 10.08 L20.65 8.99 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M24 2.2 L27.35 8.99 L34.84 10.08 L29.42 15.36 L30.7 22.82 L24 19.3 L17.3 22.82 L18.58 15.36 L13.16 10.08 L20.65 8.99 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s2">
    <path class="sh" d="M12.4 22.6 L15.75 29.39 L23.24 30.48 L17.82 35.76 L19.1 43.22 L12.4 39.7 L5.7 43.22 L6.98 35.76 L1.56 30.48 L9.05 29.39 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M12.4 22.6 L15.75 29.39 L23.24 30.48 L17.82 35.76 L19.1 43.22 L12.4 39.7 L5.7 43.22 L6.98 35.76 L1.56 30.48 L9.05 29.39 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="s3">
    <path class="sh" d="M35.6 22.6 L38.95 29.39 L46.44 30.48 L41.02 35.76 L42.3 43.22 L35.6 39.7 L28.9 43.22 L30.18 35.76 L24.76 30.48 L32.25 29.39 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M35.6 22.6 L38.95 29.39 L46.44 30.48 L41.02 35.76 L42.3 43.22 L35.6 39.7 L28.9 43.22 L30.18 35.76 L24.76 30.48 L32.25 29.39 Z" fill="#FFAE1F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="s1">
    <path class="gap" d="M24 2.2 L27.35 8.99 L34.84 10.08 L29.42 15.36 L30.7 22.82 L24 19.3 L17.3 22.82 L18.58 15.36 L13.16 10.08 L20.65 8.99 Z"/>
    <path d="M24 2.2 L27.35 8.99 L34.84 10.08 L29.42 15.36 L30.7 22.82 L24 19.3 L17.3 22.82 L18.58 15.36 L13.16 10.08 L20.65 8.99 Z"/>
    </g>
    <g data-part="s2">
    <path class="gap" d="M12.4 22.6 L15.75 29.39 L23.24 30.48 L17.82 35.76 L19.1 43.22 L12.4 39.7 L5.7 43.22 L6.98 35.76 L1.56 30.48 L9.05 29.39 Z"/>
    <path d="M12.4 22.6 L15.75 29.39 L23.24 30.48 L17.82 35.76 L19.1 43.22 L12.4 39.7 L5.7 43.22 L6.98 35.76 L1.56 30.48 L9.05 29.39 Z"/>
    </g>
    <g data-part="s3">
    <path class="gap" d="M35.6 22.6 L38.95 29.39 L46.44 30.48 L41.02 35.76 L42.3 43.22 L35.6 39.7 L28.9 43.22 L30.18 35.76 L24.76 30.48 L32.25 29.39 Z"/>
    <path d="M35.6 22.6 L38.95 29.39 L46.44 30.48 L41.02 35.76 L42.3 43.22 L35.6 39.7 L28.9 43.22 L30.18 35.76 L24.76 30.48 L32.25 29.39 Z"/>
    </g>`,
  line: `
    <g data-part="s1">
    <path class="s" d="M24 2.2 L27.35 8.99 L34.84 10.08 L29.42 15.36 L30.7 22.82 L24 19.3 L17.3 22.82 L18.58 15.36 L13.16 10.08 L20.65 8.99 Z"/>
    </g>
    <g data-part="s2">
    <path class="s ac" d="M12.4 22.6 L15.75 29.39 L23.24 30.48 L17.82 35.76 L19.1 43.22 L12.4 39.7 L5.7 43.22 L6.98 35.76 L1.56 30.48 L9.05 29.39 Z"/>
    </g>
    <g data-part="s3">
    <path class="s" d="M35.6 22.6 L38.95 29.39 L46.44 30.48 L41.02 35.76 L42.3 43.22 L35.6 39.7 L28.9 43.22 L30.18 35.76 L24.76 30.48 L32.25 29.39 Z"/>
    </g>`,
  pen: { 0: [6.8, 6.2] },
  parts: { s1: null, s2: null, s3: null },
  motion: [
    { verb: "pop", part: "s1", scale: 1.18, sfx: "sparkle", delay: 0 },
    { verb: "pop", part: "s2", scale: 1.18, sfx: "none", delay: 80 },
    { verb: "pop", part: "s3", scale: 1.18, sfx: "none", delay: 160 },
  ],
};
