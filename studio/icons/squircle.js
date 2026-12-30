// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "squircle", label: "Squircle", group: "Basic shapes", story: "Squishes and springs back", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z"/>
    <path d="M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z"/>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "pop", part: "shape", scale: 1.13, sfx: "round" },
  ],
};
