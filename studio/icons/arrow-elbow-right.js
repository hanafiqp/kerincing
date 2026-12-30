// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-elbow-right", label: "Arrow elbow right", group: "Arrows & navigation", story: "Turns the corner", color: "#4A90FF",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arrow">
    <path class="sh" d="M8.7 5 Q5.7 5 5.7 8 L5.7 27.3 Q5.7 32.3 10.7 32.3 L31 32.3 Q34 32.3 34 29.3 L34 28.7 Q34 25.7 31 25.7 L17.3 25.7 Q12.3 25.7 12.3 20.7 L12.3 8 Q12.3 5 9.3 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.7 5 Q5.7 5 5.7 8 L5.7 27.3 Q5.7 32.3 10.7 32.3 L31 32.3 Q34 32.3 34 29.3 L34 28.7 Q34 25.7 31 25.7 L17.3 25.7 Q12.3 25.7 12.3 20.7 L12.3 8 Q12.3 5 9.3 5 Z" fill="#4A90FF"/>
    <path class="sh" d="M44.14 28.44 Q45.2 29 44.14 29.56 L29.94 37.08 Q28.88 37.64 28.88 36.44 L28.88 21.56 Q28.88 20.36 29.94 20.92 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M44.14 28.44 Q45.2 29 44.14 29.56 L29.94 37.08 Q28.88 37.64 28.88 36.44 L28.88 21.56 Q28.88 20.36 29.94 20.92 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="gap" d="M8.7 5 Q5.7 5 5.7 8 L5.7 27.3 Q5.7 32.3 10.7 32.3 L31 32.3 Q34 32.3 34 29.3 L34 28.7 Q34 25.7 31 25.7 L17.3 25.7 Q12.3 25.7 12.3 20.7 L12.3 8 Q12.3 5 9.3 5 Z"/>
    <path d="M8.7 5 Q5.7 5 5.7 8 L5.7 27.3 Q5.7 32.3 10.7 32.3 L31 32.3 Q34 32.3 34 29.3 L34 28.7 Q34 25.7 31 25.7 L17.3 25.7 Q12.3 25.7 12.3 20.7 L12.3 8 Q12.3 5 9.3 5 Z"/>
    <path class="gap" d="M44.14 28.44 Q45.2 29 44.14 29.56 L29.94 37.08 Q28.88 37.64 28.88 36.44 L28.88 21.56 Q28.88 20.36 29.94 20.92 Z"/>
    <path d="M44.14 28.44 Q45.2 29 44.14 29.56 L29.94 37.08 Q28.88 37.64 28.88 36.44 L28.88 21.56 Q28.88 20.36 29.94 20.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="s" d="M8.7 5 Q5.7 5 5.7 8 L5.7 27.3 Q5.7 32.3 10.7 32.3 L31 32.3 Q34 32.3 34 29.3 L34 28.7 Q34 25.7 31 25.7 L17.3 25.7 Q12.3 25.7 12.3 20.7 L12.3 8 Q12.3 5 9.3 5 Z"/>
    <path class="s" d="M44.14 28.44 Q45.2 29 44.14 29.56 L29.94 37.08 Q28.88 37.64 28.88 36.44 L28.88 21.56 Q28.88 20.36 29.94 20.92 Z"/>
    </g>
    </g>`,
  pen: { 0: "M9 5 L9 23 Q9 29 15 29 L34 29", 1: "M34 29 L43.04 28.87 M29.89 36.59 L43.04 28.87 L30.01 21.3" },
  parts: { all: null, arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "bend" },
  ],
};
