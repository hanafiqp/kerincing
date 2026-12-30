// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "oil-barrel", label: "Oil barrel", group: "Energy", story: "Sloshes", color: "#C9482E",
  body: "metal", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="barrel">
    <path class="sh" d="M9 6 A2.6 2.6 0 0 1 11.6 3.6 H36.4 A2.6 2.6 0 0 1 39 6 V42 A2.6 2.6 0 0 1 36.4 44.4 H11.6 A2.6 2.6 0 0 1 9 42 Z" fill="#993a2f" transform="translate(0 1.6)"/>
    <path d="M9 6 A2.6 2.6 0 0 1 11.6 3.6 H36.4 A2.6 2.6 0 0 1 39 6 V42 A2.6 2.6 0 0 1 36.4 44.4 H11.6 A2.6 2.6 0 0 1 9 42 Z" fill="#C9482E"/>
    <path d="M24 16.4 C26.6 20 29.6 22.6 29.6 26 A5.6 5.6 0 0 1 18.4 26 C18.4 22.6 21.4 20 24 16.4 Z" fill="#f3d7d1"/>
    <path d="M10 12 L38 12 M10 36 L38 36" fill="none" stroke="#993a2f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="gap" d="M9 6 A2.6 2.6 0 0 1 11.6 3.6 H36.4 A2.6 2.6 0 0 1 39 6 V42 A2.6 2.6 0 0 1 36.4 44.4 H11.6 A2.6 2.6 0 0 1 9 42 Z"/>
    <path d="M9 6 A2.6 2.6 0 0 1 11.6 3.6 H36.4 A2.6 2.6 0 0 1 39 6 V42 A2.6 2.6 0 0 1 36.4 44.4 H11.6 A2.6 2.6 0 0 1 9 42 Z"/>
    <path class="ko" d="M24 16.4 C26.6 20 29.6 22.6 29.6 26 A5.6 5.6 0 0 1 18.4 26 C18.4 22.6 21.4 20 24 16.4 Z"/>
    <path class="ko" d="M10 12.1 Q10 13.4 11.3 13.4 L36.7 13.4 Q38 13.4 38 12.1 L38 11.9 Q38 10.6 36.7 10.6 L11.3 10.6 Q10 10.6 10 11.9 Z"/>
    <path class="ko" d="M10 36.1 Q10 37.4 11.3 37.4 L36.7 37.4 Q38 37.4 38 36.1 L38 35.9 Q38 34.6 36.7 34.6 L11.3 34.6 Q10 34.6 10 35.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="s" d="M9 6 A2.6 2.6 0 0 1 11.6 3.6 H36.4 A2.6 2.6 0 0 1 39 6 V42 A2.6 2.6 0 0 1 36.4 44.4 H11.6 A2.6 2.6 0 0 1 9 42 Z"/>
    <path class="s lt" d="M24 16.4 C26.6 20 29.6 22.6 29.6 26 A5.6 5.6 0 0 1 18.4 26 C18.4 22.6 21.4 20 24 16.4 Z"/>
    <path d="M10 12 L38 12 M10 36 L38 36"/>
    </g>
    </g>`,
  pen: { 0: [19.4, 7.4] },
  parts: { all: null, barrel: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "water" },
  ],
};
