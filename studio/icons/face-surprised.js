// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-surprised", label: "Face surprised", group: "Faces", story: "Jumps with a gasp", color: "#FFC533",
  body: "creature", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="18" r="3" fill="#5B3306"/>
    <circle cx="31.6" cy="18" r="3" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <circle cx="24" cy="32" r="5" fill="#5B3306"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="18" r="3"/>
    <circle class="ko" cx="31.6" cy="18" r="3"/>
    </g>
    <g data-part="mouth">
    <circle class="ko" cx="24" cy="32" r="5"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="18" r="2.55"/>
    <circle class="dot" cx="31.6" cy="18" r="2.55"/>
    </g>
    <g data-part="mouth">
    <circle class="dot" cx="24" cy="32" r="4.25"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "pop" },
    { verb: "pop", part: "mouth", scale: 1.25, sfx: "none", delay: 120 },
  ],
};
