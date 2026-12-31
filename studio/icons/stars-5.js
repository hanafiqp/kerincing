// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stars-5", label: "Stars 5", group: "Numbers & rings", story: "5 stars light up", color: "#FFAE1F", accent: "#FF8F4A",
  body: "glass", size: 0.4,
  glass: { front: ["s1", "s3", "s5"], back: ["s2", "s4"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="s1">
    <path class="sh" d="M24 15.6 L26.65 20.96 L32.56 21.82 L28.28 25.99 L29.29 31.88 L24 29.1 L18.71 31.88 L19.72 25.99 L15.44 21.82 L21.35 20.96 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M24 15.6 L26.65 20.96 L32.56 21.82 L28.28 25.99 L29.29 31.88 L24 29.1 L18.71 31.88 L19.72 25.99 L15.44 21.82 L21.35 20.96 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s2">
    <path class="sh" d="M9.8 2.4 L12.15 7.16 L17.41 7.93 L13.6 11.64 L14.5 16.87 L9.8 14.4 L5.1 16.87 L6 11.64 L2.19 7.93 L7.45 7.16 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M9.8 2.4 L12.15 7.16 L17.41 7.93 L13.6 11.64 L14.5 16.87 L9.8 14.4 L5.1 16.87 L6 11.64 L2.19 7.93 L7.45 7.16 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="s3">
    <path class="sh" d="M38.2 2.4 L40.55 7.16 L45.81 7.93 L42 11.64 L42.9 16.87 L38.2 14.4 L33.5 16.87 L34.4 11.64 L30.59 7.93 L35.85 7.16 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M38.2 2.4 L40.55 7.16 L45.81 7.93 L42 11.64 L42.9 16.87 L38.2 14.4 L33.5 16.87 L34.4 11.64 L30.59 7.93 L35.85 7.16 Z" fill="#FFAE1F"/>
    </g>
    <g data-part="s4">
    <path class="sh" d="M9.8 30.4 L12.15 35.16 L17.41 35.93 L13.6 39.64 L14.5 44.87 L9.8 42.4 L5.1 44.87 L6 39.64 L2.19 35.93 L7.45 35.16 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M9.8 30.4 L12.15 35.16 L17.41 35.93 L13.6 39.64 L14.5 44.87 L9.8 42.4 L5.1 44.87 L6 39.64 L2.19 35.93 L7.45 35.16 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="s5">
    <path class="sh" d="M38.2 30.4 L40.55 35.16 L45.81 35.93 L42 39.64 L42.9 44.87 L38.2 42.4 L33.5 44.87 L34.4 39.64 L30.59 35.93 L35.85 35.16 Z" fill="#c18623" transform="translate(0 1.6)"/>
    <path d="M38.2 30.4 L40.55 35.16 L45.81 35.93 L42 39.64 L42.9 44.87 L38.2 42.4 L33.5 44.87 L34.4 39.64 L30.59 35.93 L35.85 35.16 Z" fill="#FFAE1F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="s1">
    <path class="gap" d="M24 15.6 L26.65 20.96 L32.56 21.82 L28.28 25.99 L29.29 31.88 L24 29.1 L18.71 31.88 L19.72 25.99 L15.44 21.82 L21.35 20.96 Z"/>
    <path d="M24 15.6 L26.65 20.96 L32.56 21.82 L28.28 25.99 L29.29 31.88 L24 29.1 L18.71 31.88 L19.72 25.99 L15.44 21.82 L21.35 20.96 Z"/>
    </g>
    <g data-part="s2">
    <path class="gap" d="M9.8 2.4 L12.15 7.16 L17.41 7.93 L13.6 11.64 L14.5 16.87 L9.8 14.4 L5.1 16.87 L6 11.64 L2.19 7.93 L7.45 7.16 Z"/>
    <path d="M9.8 2.4 L12.15 7.16 L17.41 7.93 L13.6 11.64 L14.5 16.87 L9.8 14.4 L5.1 16.87 L6 11.64 L2.19 7.93 L7.45 7.16 Z"/>
    </g>
    <g data-part="s3">
    <path class="gap" d="M38.2 2.4 L40.55 7.16 L45.81 7.93 L42 11.64 L42.9 16.87 L38.2 14.4 L33.5 16.87 L34.4 11.64 L30.59 7.93 L35.85 7.16 Z"/>
    <path d="M38.2 2.4 L40.55 7.16 L45.81 7.93 L42 11.64 L42.9 16.87 L38.2 14.4 L33.5 16.87 L34.4 11.64 L30.59 7.93 L35.85 7.16 Z"/>
    </g>
    <g data-part="s4">
    <path class="gap" d="M9.8 30.4 L12.15 35.16 L17.41 35.93 L13.6 39.64 L14.5 44.87 L9.8 42.4 L5.1 44.87 L6 39.64 L2.19 35.93 L7.45 35.16 Z"/>
    <path d="M9.8 30.4 L12.15 35.16 L17.41 35.93 L13.6 39.64 L14.5 44.87 L9.8 42.4 L5.1 44.87 L6 39.64 L2.19 35.93 L7.45 35.16 Z"/>
    </g>
    <g data-part="s5">
    <path class="gap" d="M38.2 30.4 L40.55 35.16 L45.81 35.93 L42 39.64 L42.9 44.87 L38.2 42.4 L33.5 44.87 L34.4 39.64 L30.59 35.93 L35.85 35.16 Z"/>
    <path d="M38.2 30.4 L40.55 35.16 L45.81 35.93 L42 39.64 L42.9 44.87 L38.2 42.4 L33.5 44.87 L34.4 39.64 L30.59 35.93 L35.85 35.16 Z"/>
    </g>`,
  line: `
    <g data-part="s1">
    <path class="s" d="M24 15.6 L26.65 20.96 L32.56 21.82 L28.28 25.99 L29.29 31.88 L24 29.1 L18.71 31.88 L19.72 25.99 L15.44 21.82 L21.35 20.96 Z"/>
    </g>
    <g data-part="s2">
    <path class="s ac" d="M9.8 2.4 L12.15 7.16 L17.41 7.93 L13.6 11.64 L14.5 16.87 L9.8 14.4 L5.1 16.87 L6 11.64 L2.19 7.93 L7.45 7.16 Z"/>
    </g>
    <g data-part="s3">
    <path class="s" d="M38.2 2.4 L40.55 7.16 L45.81 7.93 L42 11.64 L42.9 16.87 L38.2 14.4 L33.5 16.87 L34.4 11.64 L30.59 7.93 L35.85 7.16 Z"/>
    </g>
    <g data-part="s4">
    <path class="s ac" d="M9.8 30.4 L12.15 35.16 L17.41 35.93 L13.6 39.64 L14.5 44.87 L9.8 42.4 L5.1 44.87 L6 39.64 L2.19 35.93 L7.45 35.16 Z"/>
    </g>
    <g data-part="s5">
    <path class="s" d="M38.2 30.4 L40.55 35.16 L45.81 35.93 L42 39.64 L42.9 44.87 L38.2 42.4 L33.5 44.87 L34.4 39.64 L30.59 35.93 L35.85 35.16 Z"/>
    </g>`,
  pen: { 0: [3.8, 6.2] },
  parts: { s1: null, s2: null, s3: null, s4: null, s5: null },
  motion: [
    { verb: "pop", part: "s1", scale: 1.18, sfx: "sparkle", delay: 0 },
    { verb: "pop", part: "s2", scale: 1.18, sfx: "none", delay: 80 },
    { verb: "pop", part: "s3", scale: 1.18, sfx: "none", delay: 160 },
    { verb: "pop", part: "s4", scale: 1.18, sfx: "none", delay: 240 },
    { verb: "pop", part: "s5", scale: 1.18, sfx: "none", delay: 320 },
  ],
};
