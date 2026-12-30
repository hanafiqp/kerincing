// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ghost", label: "Ghost", group: "Games & toys", story: "Floats through the wall", color: "#7FA3E8",
  body: "cloth", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ghost">
    <path class="sh" d="M24 3.6 C34 3.6 40 11 40 21 V42 A2.2 2.2 0 0 1 36 43.4 L32 39 L28 43.4 A2 2 0 0 1 25 43.4 L24 42 L23 43.4 A2 2 0 0 1 20 43.4 L16 39 L12 43.4 A2.2 2.2 0 0 1 8 42 V21 C8 11 14 3.6 24 3.6 Z" fill="#627eb8" transform="translate(0 1.6)"/>
    <path d="M24 3.6 C34 3.6 40 11 40 21 V42 A2.2 2.2 0 0 1 36 43.4 L32 39 L28 43.4 A2 2 0 0 1 25 43.4 L24 42 L23 43.4 A2 2 0 0 1 20 43.4 L16 39 L12 43.4 A2.2 2.2 0 0 1 8 42 V21 C8 11 14 3.6 24 3.6 Z" fill="#7FA3E8"/>
    <circle cx="18" cy="19" r="2.8" fill="#627eb8"/>
    <circle cx="30" cy="19" r="2.8" fill="#627eb8"/>
    <circle cx="24" cy="28" r="3.2" fill="#627eb8"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ghost">
    <path class="gap" d="M24 3.6 C34 3.6 40 11 40 21 V42 A2.2 2.2 0 0 1 36 43.4 L32 39 L28 43.4 A2 2 0 0 1 25 43.4 L24 42 L23 43.4 A2 2 0 0 1 20 43.4 L16 39 L12 43.4 A2.2 2.2 0 0 1 8 42 V21 C8 11 14 3.6 24 3.6 Z"/>
    <path d="M24 3.6 C34 3.6 40 11 40 21 V42 A2.2 2.2 0 0 1 36 43.4 L32 39 L28 43.4 A2 2 0 0 1 25 43.4 L24 42 L23 43.4 A2 2 0 0 1 20 43.4 L16 39 L12 43.4 A2.2 2.2 0 0 1 8 42 V21 C8 11 14 3.6 24 3.6 Z"/>
    <circle class="ko" cx="18" cy="19" r="2.8"/>
    <circle class="ko" cx="30" cy="19" r="2.8"/>
    <circle class="ko" cx="24" cy="28" r="3.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ghost">
    <path class="s" d="M24 3.6 C34 3.6 40 11 40 21 V42 A2.2 2.2 0 0 1 36 43.4 L32 39 L28 43.4 A2 2 0 0 1 25 43.4 L24 42 L23 43.4 A2 2 0 0 1 20 43.4 L16 39 L12 43.4 A2.2 2.2 0 0 1 8 42 V21 C8 11 14 3.6 24 3.6 Z"/>
    <circle class="dot" cx="18" cy="19" r="2.38"/>
    <circle class="dot" cx="30" cy="19" r="2.38"/>
    <circle class="dot" cx="24" cy="28" r="2.72"/>
    </g>
    </g>`,
  pen: { 0: [13.4, 7.4] },
  parts: { all: null, ghost: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 200, sfx: "wind" },
  ],
};
