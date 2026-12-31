// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cowbell", label: "Cowbell", group: "Play & wonders", story: "Clonk, clonk", color: "#FFBE2E", accent: "#A9683A",
  body: "metal", size: 0.5,
  glass: { front: ["bell"], back: ["loop", "clapper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="loop">
    <path class="sh" d="M17.4 12 Q19.2 12 19.2 10.2 L19.2 9.1 Q19.2 6.2 22.1 6.2 L25.9 6.2 Q28.8 6.2 28.8 9.1 L28.8 10.2 Q28.8 12 30.6 12 L31.4 12 Q33.2 12 33.2 10.2 L33.2 5.8 Q33.2 1.8 29.2 1.8 L18.8 1.8 Q14.8 1.8 14.8 5.8 L14.8 10.2 Q14.8 12 16.6 12 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M17.4 12 Q19.2 12 19.2 10.2 L19.2 9.1 Q19.2 6.2 22.1 6.2 L25.9 6.2 Q28.8 6.2 28.8 9.1 L28.8 10.2 Q28.8 12 30.6 12 L31.4 12 Q33.2 12 33.2 10.2 L33.2 5.8 Q33.2 1.8 29.2 1.8 L18.8 1.8 Q14.8 1.8 14.8 5.8 L14.8 10.2 Q14.8 12 16.6 12 Z" fill="#A9683A"/>
    </g>
    <g data-part="clapper">
    <path class="sh" d="M19.6 41 A4.4 4.4 0 1 0 28.4 41 A4.4 4.4 0 1 0 19.6 41 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M19.6 41 A4.4 4.4 0 1 0 28.4 41 A4.4 4.4 0 1 0 19.6 41 Z" fill="#A9683A"/>
    </g>
    <g data-part="bell">
    <path class="sh" d="M15 10 H33 L40 37 A2.6 2.6 0 0 1 37.4 40 H10.6 A2.6 2.6 0 0 1 8 37 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 10 H33 L40 37 A2.6 2.6 0 0 1 37.4 40 H10.6 A2.6 2.6 0 0 1 8 37 Z" fill="#FFBE2E"/>
    <path d="M18 18 L16 30" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="loop">
    <path class="gap" d="M17.4 12 Q19.2 12 19.2 10.2 L19.2 9.1 Q19.2 6.2 22.1 6.2 L25.9 6.2 Q28.8 6.2 28.8 9.1 L28.8 10.2 Q28.8 12 30.6 12 L31.4 12 Q33.2 12 33.2 10.2 L33.2 5.8 Q33.2 1.8 29.2 1.8 L18.8 1.8 Q14.8 1.8 14.8 5.8 L14.8 10.2 Q14.8 12 16.6 12 Z"/>
    <path d="M17.4 12 Q19.2 12 19.2 10.2 L19.2 9.1 Q19.2 6.2 22.1 6.2 L25.9 6.2 Q28.8 6.2 28.8 9.1 L28.8 10.2 Q28.8 12 30.6 12 L31.4 12 Q33.2 12 33.2 10.2 L33.2 5.8 Q33.2 1.8 29.2 1.8 L18.8 1.8 Q14.8 1.8 14.8 5.8 L14.8 10.2 Q14.8 12 16.6 12 Z"/>
    </g>
    <g data-part="clapper">
    <path class="gap" d="M19.6 41 A4.4 4.4 0 1 0 28.4 41 A4.4 4.4 0 1 0 19.6 41 Z"/>
    <path d="M19.6 41 A4.4 4.4 0 1 0 28.4 41 A4.4 4.4 0 1 0 19.6 41 Z"/>
    </g>
    <g data-part="bell">
    <path class="gap" d="M15 10 H33 L40 37 A2.6 2.6 0 0 1 37.4 40 H10.6 A2.6 2.6 0 0 1 8 37 Z"/>
    <path d="M15 10 H33 L40 37 A2.6 2.6 0 0 1 37.4 40 H10.6 A2.6 2.6 0 0 1 8 37 Z"/>
    <path class="ko" d="M17.87 17.98 Q16.19 17.7 15.91 19.38 L14.47 28.02 Q14.19 29.7 15.87 29.98 L16.13 30.02 Q17.81 30.3 18.09 28.62 L19.53 19.98 Q19.81 18.3 18.13 18.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="loop">
    <path class="s ac" d="M17.4 12 Q19.2 12 19.2 10.2 L19.2 9.1 Q19.2 6.2 22.1 6.2 L25.9 6.2 Q28.8 6.2 28.8 9.1 L28.8 10.2 Q28.8 12 30.6 12 L31.4 12 Q33.2 12 33.2 10.2 L33.2 5.8 Q33.2 1.8 29.2 1.8 L18.8 1.8 Q14.8 1.8 14.8 5.8 L14.8 10.2 Q14.8 12 16.6 12 Z"/>
    </g>
    <g data-part="clapper">
    <path class="s ac" d="M19.6 41 A4.4 4.4 0 1 0 28.4 41 A4.4 4.4 0 1 0 19.6 41 Z"/>
    </g>
    <g data-part="bell">
    <path class="s" d="M15 10 H33 L40 37 A2.6 2.6 0 0 1 37.4 40 H10.6 A2.6 2.6 0 0 1 8 37 Z"/>
    <path d="M18 18 L16 30"/>
    </g>
    </g>`,
  pen: { 0: "M17 12 L17 8 Q17 4 21 4 L27 4 Q31 4 31 8 L31 12", 2: [25.4, 7.4] },
  parts: { all: null, loop: "all", clapper: "all", bell: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 5], amp: 9, cycles: 2, tone: "none", sfx: "tram-bell" },
  ],
};
