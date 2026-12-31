// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hummingbird", label: "Hummingbird", group: "Trips", story: "Hovers, wings a blur", color: "#2FC274", accent: "#16B8C4",
  body: "creature", size: 0.1,
  glass: { front: ["body"], back: ["beak", "wing"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beak">
    <path class="sh" d="M12.09 15.22 Q12.81 13.68 11.27 12.96 L4.15 9.6 Q2.61 8.88 1.89 10.42 L1.71 10.78 Q.99 12.32 2.53 13.04 L9.65 16.4 Q11.19 17.12 11.91 15.58 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.09 15.22 Q12.81 13.68 11.27 12.96 L4.15 9.6 Q2.61 8.88 1.89 10.42 L1.71 10.78 Q.99 12.32 2.53 13.04 L9.65 16.4 Q11.19 17.12 11.91 15.58 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="wing">
    <path class="sh" d="M21 22 C21 10 30 3 44.6 3.4 C45 15 38 25 27 28 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21 22 C21 10 30 3 44.6 3.4 C45 15 38 25 27 28 Z" fill="#16B8C4"/>
    <path d="M27 20 L38 9.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M17 8.4 C24 8.4 27 13 28 19.4 C29 27 32 34 40 43 A1.6 1.6 0 0 1 38.6 45 C27 44 16 38 12 28 C9 20 8.6 8.4 17 8.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17 8.4 C24 8.4 27 13 28 19.4 C29 27 32 34 40 43 A1.6 1.6 0 0 1 38.6 45 C27 44 16 38 12 28 C9 20 8.6 8.4 17 8.4 Z" fill="#2FC274"/>
    <circle cx="16.4" cy="15.4" r="2" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beak">
    <path class="gap" d="M12.09 15.22 Q12.81 13.68 11.27 12.96 L4.15 9.6 Q2.61 8.88 1.89 10.42 L1.71 10.78 Q.99 12.32 2.53 13.04 L9.65 16.4 Q11.19 17.12 11.91 15.58 Z"/>
    <path d="M12.09 15.22 Q12.81 13.68 11.27 12.96 L4.15 9.6 Q2.61 8.88 1.89 10.42 L1.71 10.78 Q.99 12.32 2.53 13.04 L9.65 16.4 Q11.19 17.12 11.91 15.58 Z"/>
    </g>
    <g data-part="wing">
    <path class="gap" d="M21 22 C21 10 30 3 44.6 3.4 C45 15 38 25 27 28 Z"/>
    <path d="M21 22 C21 10 30 3 44.6 3.4 C45 15 38 25 27 28 Z"/>
    <path class="ko" d="M27.07 20.07 Q27.97 21.01 28.91 20.11 L38.04 11.31 Q38.97 10.41 38.07 9.47 L37.93 9.33 Q37.03 8.39 36.09 9.29 L26.96 18.09 Q26.03 18.99 26.93 19.93 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M17 8.4 C24 8.4 27 13 28 19.4 C29 27 32 34 40 43 A1.6 1.6 0 0 1 38.6 45 C27 44 16 38 12 28 C9 20 8.6 8.4 17 8.4 Z"/>
    <path d="M17 8.4 C24 8.4 27 13 28 19.4 C29 27 32 34 40 43 A1.6 1.6 0 0 1 38.6 45 C27 44 16 38 12 28 C9 20 8.6 8.4 17 8.4 Z"/>
    <circle class="ko" cx="16.4" cy="15.4" r="2"/>
    </g>`,
  line: `
    <g data-part="beak">
    <path class="s ac" d="M12.09 15.22 Q12.81 13.68 11.27 12.96 L4.15 9.6 Q2.61 8.88 1.89 10.42 L1.71 10.78 Q.99 12.32 2.53 13.04 L9.65 16.4 Q11.19 17.12 11.91 15.58 Z"/>
    </g>
    <g data-part="wing">
    <path class="s ac" d="M21 22 C21 10 30 3 44.6 3.4 C45 15 38 25 27 28 Z"/>
    <path d="M27 20 L38 9.4"/>
    </g>
    <g data-part="body">
    <path class="s" d="M17 8.4 C24 8.4 27 13 28 19.4 C29 27 32 34 40 43 A1.6 1.6 0 0 1 38.6 45 C27 44 16 38 12 28 C9 20 8.6 8.4 17 8.4 Z"/>
    <circle class="dot" cx="16.4" cy="15.4" r="1.7"/>
    </g>`,
  pen: { 0: "M12 15.4 L1.8 10.6", 1: [36.2, 6.2], 3: [33.2, 7.2] },
  parts: { beak: null, wing: null, body: null },
  motion: [
    { verb: "ring", part: "wing", pivot: [24, 24], amp: 16, cycles: 4, tone: "none", sfx: "flap", style: "rattle" },
    { verb: "slide", part: "body", by: [-2.6, -1.6], hold: 50, sfx: "none" },
    { verb: "slide", part: "beak", by: [-2.6, -1.6], hold: 50, sfx: "none" },
  ],
};
