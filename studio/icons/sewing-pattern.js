// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sewing-pattern", label: "Sewing pattern", group: "Wear & sew", story: "Cut along the dashes", color: "#FFE3B0", accent: "#16B8C4",
  body: "paper", size: 0.3,
  glass: { front: ["paper"], back: [], top: ["shirt", "cuts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="paper">
    <path class="sh" d="M7 4 H41 A4 4 0 0 1 45 8 V40 A4 4 0 0 1 41 44 H7 A4 4 0 0 1 3 40 V8 A4 4 0 0 1 7 4 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V40 A4 4 0 0 1 41 44 H7 A4 4 0 0 1 3 40 V8 A4 4 0 0 1 7 4 Z" fill="#FFE3B0"/>
    </g>
    <g data-part="shirt">
    <path class="sh" d="M17 11 C19 15 29 15 31 11 L40 16.4 L36.6 24 L33 22.6 V37 H15 V22.6 L11.4 24 L8 16.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M17 11 C19 15 29 15 31 11 L40 16.4 L36.6 24 L33 22.6 V37 H15 V22.6 L11.4 24 L8 16.4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="cuts">
    <path d="M20 27 L20 31 M28 27 L28 31" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="paper">
    <path class="gap" d="M7 4 H41 A4 4 0 0 1 45 8 V40 A4 4 0 0 1 41 44 H7 A4 4 0 0 1 3 40 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V40 A4 4 0 0 1 41 44 H7 A4 4 0 0 1 3 40 V8 A4 4 0 0 1 7 4 Z"/>
    </g>
    <g data-part="shirt">
    <path class="gap" d="M17 11 C19 15 29 15 31 11 L40 16.4 L36.6 24 L33 22.6 V37 H15 V22.6 L11.4 24 L8 16.4 Z"/>
    <path d="M17 11 C19 15 29 15 31 11 L40 16.4 L36.6 24 L33 22.6 V37 H15 V22.6 L11.4 24 L8 16.4 Z"/>
    </g>
    <g data-part="cuts">
    <path class="ko" d="M19.88 27 Q18.38 27 18.38 28.5 L18.38 29.5 Q18.38 31 19.88 31 L20.12 31 Q21.62 31 21.62 29.5 L21.62 28.5 Q21.62 27 20.12 27 Z"/>
    <path class="ko" d="M27.88 27 Q26.38 27 26.38 28.5 L26.38 29.5 Q26.38 31 27.88 31 L28.12 31 Q29.62 31 29.62 29.5 L29.62 28.5 Q29.62 27 28.12 27 Z"/>
    </g>`,
  line: `
    <g data-part="paper">
    <path class="s" d="M7 4 H41 A4 4 0 0 1 45 8 V40 A4 4 0 0 1 41 44 H7 A4 4 0 0 1 3 40 V8 A4 4 0 0 1 7 4 Z"/>
    </g>
    <g data-part="shirt">
    <path class="s ac" d="M17 11 C19 15 29 15 31 11 L40 16.4 L36.6 24 L33 22.6 V37 H15 V22.6 L11.4 24 L8 16.4 Z"/>
    </g>
    <g data-part="cuts">
    <path d="M20 27 L20 31 M28 27 L28 31"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 1: [40.4, 7.4] },
  parts: { paper: null, shirt: null, cuts: null },
  motion: [
    { verb: "slide", part: "shirt", by: [0, -2], hold: 50, sfx: "snip" },
  ],
};
