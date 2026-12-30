// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "band-heart", label: "Band heart", group: "Medicine", story: "All patched up", color: "#FF5C93", accent: "#FFD0A0",
  body: "creature", size: 0.3,
  glass: { front: ["heart"], back: ["patch"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 43.4 C14.14 36.44 3.7 28.32 3.7 19.04 C3.7 6.86 18.78 4.54 24 15.56 C29.22 4.54 44.3 6.86 44.3 19.04 C44.3 28.32 33.86 36.44 24 43.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 43.4 C14.14 36.44 3.7 28.32 3.7 19.04 C3.7 6.86 18.78 4.54 24 15.56 C29.22 4.54 44.3 6.86 44.3 19.04 C44.3 28.32 33.86 36.44 24 43.4 Z" fill="#FF5C93"/>
    </g>
    <g data-part="patch">
    <path class="sh" d="M14.88 24.51 L28.45 16.03 A4 4 -32 0 1 33.96 17.3 L34.71 18.49 A4 4 -32 0 1 33.43 24 L19.87 32.48 A4 4 -32 0 1 14.35 31.21 L13.61 30.02 A4 4 -32 0 1 14.88 24.51 Z" fill="#c19f83" transform="translate(0 1.6)"/>
    <path d="M14.88 24.51 L28.45 16.03 A4 4 -32 0 1 33.96 17.3 L34.71 18.49 A4 4 -32 0 1 33.43 24 L19.87 32.48 A4 4 -32 0 1 14.35 31.21 L13.61 30.02 A4 4 -32 0 1 14.88 24.51 Z" fill="#FFD0A0"/>
    <circle cx="22.4" cy="25" r="1.4" fill="#c19f83"/>
    <circle cx="25.6" cy="23" r="1.4" fill="#c19f83"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 43.4 C14.14 36.44 3.7 28.32 3.7 19.04 C3.7 6.86 18.78 4.54 24 15.56 C29.22 4.54 44.3 6.86 44.3 19.04 C44.3 28.32 33.86 36.44 24 43.4 Z"/>
    <path d="M24 43.4 C14.14 36.44 3.7 28.32 3.7 19.04 C3.7 6.86 18.78 4.54 24 15.56 C29.22 4.54 44.3 6.86 44.3 19.04 C44.3 28.32 33.86 36.44 24 43.4 Z"/>
    </g>
    <g data-part="patch">
    <path class="gap" d="M14.88 24.51 L28.45 16.03 A4 4 -32 0 1 33.96 17.3 L34.71 18.49 A4 4 -32 0 1 33.43 24 L19.87 32.48 A4 4 -32 0 1 14.35 31.21 L13.61 30.02 A4 4 -32 0 1 14.88 24.51 Z"/>
    <path d="M14.88 24.51 L28.45 16.03 A4 4 -32 0 1 33.96 17.3 L34.71 18.49 A4 4 -32 0 1 33.43 24 L19.87 32.48 A4 4 -32 0 1 14.35 31.21 L13.61 30.02 A4 4 -32 0 1 14.88 24.51 Z"/>
    <circle class="ko" cx="22.4" cy="25" r="1.4"/>
    <circle class="ko" cx="25.6" cy="23" r="1.4"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 43.4 C14.14 36.44 3.7 28.32 3.7 19.04 C3.7 6.86 18.78 4.54 24 15.56 C29.22 4.54 44.3 6.86 44.3 19.04 C44.3 28.32 33.86 36.44 24 43.4 Z"/>
    </g>
    <g data-part="patch">
    <path class="s ac" d="M14.88 24.51 L28.45 16.03 A4 4 -32 0 1 33.96 17.3 L34.71 18.49 A4 4 -32 0 1 33.43 24 L19.87 32.48 A4 4 -32 0 1 14.35 31.21 L13.61 30.02 A4 4 -32 0 1 14.88 24.51 Z"/>
    <circle class="dot" cx="22.4" cy="25" r="1.3"/>
    <circle class="dot" cx="25.6" cy="23" r="1.3"/>
    </g>`,
  pen: { 0: [84.2, 7.4] },
  parts: { heart: null, patch: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, sfx: "heartbeat", beats: 2 },
    { verb: "press", part: "patch", depth: 1, sfx: "none" },
  ],
};
