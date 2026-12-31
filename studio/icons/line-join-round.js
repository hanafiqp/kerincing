// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-join-round", label: "Line join round", group: "Borders & spacing", story: "Meets in a round corner", color: "#FF6FA5",
  body: "metal", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shape">
    <path class="sh" d="M18 4 H42 A2 2 0 0 1 44 6 V22 A2 2 0 0 1 42 24 H24 V42 A2 2 0 0 1 22 44 H6 A2 2 0 0 1 4 42 V18 A14 14 0 0 1 18 4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M18 4 H42 A2 2 0 0 1 44 6 V22 A2 2 0 0 1 42 24 H24 V42 A2 2 0 0 1 22 44 H6 A2 2 0 0 1 4 42 V18 A14 14 0 0 1 18 4 Z" fill="#FF6FA5"/>
    <path d="M14 40 L14 14 L40 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shape">
    <path class="gap" d="M18 4 H42 A2 2 0 0 1 44 6 V22 A2 2 0 0 1 42 24 H24 V42 A2 2 0 0 1 22 44 H6 A2 2 0 0 1 4 42 V18 A14 14 0 0 1 18 4 Z"/>
    <path d="M18 4 H42 A2 2 0 0 1 44 6 V22 A2 2 0 0 1 42 24 H24 V42 A2 2 0 0 1 22 44 H6 A2 2 0 0 1 4 42 V18 A14 14 0 0 1 18 4 Z"/>
    <path class="ko" d="M14.12 40 Q15.62 40 15.62 38.5 L15.62 16.42 Q15.62 15.62 16.42 15.62 L38.5 15.62 Q40 15.62 40 14.12 L40 13.88 Q40 12.38 38.5 12.38 L13.18 12.38 Q12.38 12.38 12.38 13.18 L12.38 38.5 Q12.38 40 13.88 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shape">
    <path class="s" d="M18 4 H42 A2 2 0 0 1 44 6 V22 A2 2 0 0 1 42 24 H24 V42 A2 2 0 0 1 22 44 H6 A2 2 0 0 1 4 42 V18 A14 14 0 0 1 18 4 Z"/>
    <path d="M14 40 L14 14 L40 14"/>
    </g>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { all: null, shape: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "bend" },
  ],
};
