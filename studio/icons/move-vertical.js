// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "move-vertical", label: "Move vertical", group: "Basic arrows", story: "Slides one way, then the other", color: "#3CCB6C",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M25.7 4.7 Q24 3 22.3 4.7 L13.7 13.3 Q12 15 14.4 15 L18.6 15 Q19.2 15 19.2 15.6 L19.2 32.4 Q19.2 33 18.6 33 L14.4 33 Q12 33 13.7 34.7 L22.3 43.3 Q24 45 25.7 43.3 L34.3 34.7 Q36 33 33.6 33 L29.4 33 Q28.8 33 28.8 32.4 L28.8 15.6 Q28.8 15 29.4 15 L33.6 15 Q36 15 34.3 13.3 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M25.7 4.7 Q24 3 22.3 4.7 L13.7 13.3 Q12 15 14.4 15 L18.6 15 Q19.2 15 19.2 15.6 L19.2 32.4 Q19.2 33 18.6 33 L14.4 33 Q12 33 13.7 34.7 L22.3 43.3 Q24 45 25.7 43.3 L34.3 34.7 Q36 33 33.6 33 L29.4 33 Q28.8 33 28.8 32.4 L28.8 15.6 Q28.8 15 29.4 15 L33.6 15 Q36 15 34.3 13.3 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M25.7 4.7 Q24 3 22.3 4.7 L13.7 13.3 Q12 15 14.4 15 L18.6 15 Q19.2 15 19.2 15.6 L19.2 32.4 Q19.2 33 18.6 33 L14.4 33 Q12 33 13.7 34.7 L22.3 43.3 Q24 45 25.7 43.3 L34.3 34.7 Q36 33 33.6 33 L29.4 33 Q28.8 33 28.8 32.4 L28.8 15.6 Q28.8 15 29.4 15 L33.6 15 Q36 15 34.3 13.3 Z"/>
    <path d="M25.7 4.7 Q24 3 22.3 4.7 L13.7 13.3 Q12 15 14.4 15 L18.6 15 Q19.2 15 19.2 15.6 L19.2 32.4 Q19.2 33 18.6 33 L14.4 33 Q12 33 13.7 34.7 L22.3 43.3 Q24 45 25.7 43.3 L34.3 34.7 Q36 33 33.6 33 L29.4 33 Q28.8 33 28.8 32.4 L28.8 15.6 Q28.8 15 29.4 15 L33.6 15 Q36 15 34.3 13.3 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M25.7 4.7 Q24 3 22.3 4.7 L13.7 13.3 Q12 15 14.4 15 L18.6 15 Q19.2 15 19.2 15.6 L19.2 32.4 Q19.2 33 18.6 33 L14.4 33 Q12 33 13.7 34.7 L22.3 43.3 Q24 45 25.7 43.3 L34.3 34.7 Q36 33 33.6 33 L29.4 33 Q28.8 33 28.8 32.4 L28.8 15.6 Q28.8 15 29.4 15 L33.6 15 Q36 15 34.3 13.3 Z"/>
    </g>`,
  pen: { 0: "M24 4.6 L24 43.4 M12.96 15.64 L24 4.6 L35.04 15.64 M12.96 32.36 L22.59 41.99 Q24 43.4 25.41 41.99 L35.04 32.36" },
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3.4], hold: 40, sfx: "nudge" },
    { verb: "slide", part: "arrow", by: [0, -3.4], hold: 40, delay: 320, sfx: "none" },
  ],
};
