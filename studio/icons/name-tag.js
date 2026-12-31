// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "name-tag", label: "Name tag", group: "Desk & paper", story: "Hello, my name is", color: "#FF5263", accent: "#7C8DB5",
  body: "paper", size: 0.1,
  glass: { front: ["tag"], back: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="clip">
    <path class="sh" d="M20.4 3 H27.6 A2.4 2.4 0 0 1 30 5.4 V8.6 A2.4 2.4 0 0 1 27.6 11 H20.4 A2.4 2.4 0 0 1 18 8.6 V5.4 A2.4 2.4 0 0 1 20.4 3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20.4 3 H27.6 A2.4 2.4 0 0 1 30 5.4 V8.6 A2.4 2.4 0 0 1 27.6 11 H20.4 A2.4 2.4 0 0 1 18 8.6 V5.4 A2.4 2.4 0 0 1 20.4 3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="tag">
    <path class="sh" d="M9 9 H39 A5 5 0 0 1 44 14 V36 A5 5 0 0 1 39 41 H9 A5 5 0 0 1 4 36 V14 A5 5 0 0 1 9 9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 9 H39 A5 5 0 0 1 44 14 V36 A5 5 0 0 1 39 41 H9 A5 5 0 0 1 4 36 V14 A5 5 0 0 1 9 9 Z" fill="#FF5263"/>
    <path d="M4.6 20 H43.4 A0.6 0.6 0 0 1 44 20.6 V33.4 A0.6 0.6 0 0 1 43.4 34 H4.6 A0.6 0.6 0 0 1 4 33.4 V20.6 A0.6 0.6 0 0 1 4.6 20 Z" fill="#ffd9dd"/>
    <path d="M12 28.4 L17 25 L22 29 L28 25 L36 28" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="clip">
    <path class="gap" d="M20.4 3 H27.6 A2.4 2.4 0 0 1 30 5.4 V8.6 A2.4 2.4 0 0 1 27.6 11 H20.4 A2.4 2.4 0 0 1 18 8.6 V5.4 A2.4 2.4 0 0 1 20.4 3 Z"/>
    <path d="M20.4 3 H27.6 A2.4 2.4 0 0 1 30 5.4 V8.6 A2.4 2.4 0 0 1 27.6 11 H20.4 A2.4 2.4 0 0 1 18 8.6 V5.4 A2.4 2.4 0 0 1 20.4 3 Z"/>
    </g>
    <g data-part="tag">
    <path class="gap" d="M9 9 H39 A5 5 0 0 1 44 14 V36 A5 5 0 0 1 39 41 H9 A5 5 0 0 1 4 36 V14 A5 5 0 0 1 9 9 Z"/>
    <path d="M9 9 H39 A5 5 0 0 1 44 14 V36 A5 5 0 0 1 39 41 H9 A5 5 0 0 1 4 36 V14 A5 5 0 0 1 9 9 Z"/>
    <path class="ko" d="M4.6 20 H43.4 A0.6 0.6 0 0 1 44 20.6 V33.4 A0.6 0.6 0 0 1 43.4 34 H4.6 A0.6 0.6 0 0 1 4 33.4 V20.6 A0.6 0.6 0 0 1 4.6 20 Z"/>
    <path class="ko" d="M12.06 28.49 Q12.85 29.65 14.01 28.86 L16.27 27.33 Q16.93 26.88 17.55 27.38 L21.29 30.37 Q21.92 30.87 22.58 30.43 L27.53 27.13 Q28.19 26.69 28.94 26.97 L34.16 28.92 Q35.47 29.42 35.96 28.1 L36.04 27.9 Q36.53 26.58 35.22 26.09 L28.55 23.59 Q27.81 23.31 27.14 23.76 L22.75 26.68 Q22.08 27.13 21.46 26.63 L17.7 23.62 Q17.07 23.12 16.41 23.57 L12.31 26.36 Q11.15 27.15 11.94 28.31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="clip">
    <path class="s ac" d="M20.4 3 H27.6 A2.4 2.4 0 0 1 30 5.4 V8.6 A2.4 2.4 0 0 1 27.6 11 H20.4 A2.4 2.4 0 0 1 18 8.6 V5.4 A2.4 2.4 0 0 1 20.4 3 Z"/>
    </g>
    <g data-part="tag">
    <path class="s" d="M9 9 H39 A5 5 0 0 1 44 14 V36 A5 5 0 0 1 39 41 H9 A5 5 0 0 1 4 36 V14 A5 5 0 0 1 9 9 Z"/>
    <path class="s lt" d="M4.6 20 H43.4 A0.6 0.6 0 0 1 44 20.6 V33.4 A0.6 0.6 0 0 1 43.4 34 H4.6 A0.6 0.6 0 0 1 4 33.4 V20.6 A0.6 0.6 0 0 1 4.6 20 Z"/>
    <path d="M12 28.4 L17 25 L22 29 L28 25 L36 28"/>
    </g>
    </g>`,
  pen: { 1: [27.8, 7.4] },
  parts: { all: null, clip: "all", tag: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 6, cycles: 2, tone: "none", sfx: "clasp" },
  ],
};
