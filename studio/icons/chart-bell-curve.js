// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-bell-curve", label: "Chart bell curve", group: "Charts", story: "The curve is drawn and sways", color: "#FF5C93",
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="data">
    <path class="sh" d="M3 43.6 C15 43 14 6 24 6 C34 6 33 43 45 43.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M3 43.6 C15 43 14 6 24 6 C34 6 33 43 45 43.6 Z" fill="#FF5C93"/>
    </g>
    <g data-part="mid">
    <path d="M24 15 L24 37" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="data">
    <path class="gap" d="M3 43.6 C15 43 14 6 24 6 C34 6 33 43 45 43.6 Z"/>
    <path d="M3 43.6 C15 43 14 6 24 6 C34 6 33 43 45 43.6 Z"/>
    </g>
    <g data-part="mid">
    <path class="ko" d="M23.86 15 Q22.16 15 22.16 16.7 L22.16 35.3 Q22.16 37 23.86 37 L24.14 37 Q25.84 37 25.84 35.3 L25.84 16.7 Q25.84 15 24.14 15 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="data">
    <path class="s" d="M3 43.6 C15 43 14 6 24 6 C34 6 33 43 45 43.6 Z"/>
    </g>
    <g data-part="mid">
    <path d="M24 15 L24 37"/>
    </g>
    </g>`,
  pen: { 0: [58.4, 7.4] },
  parts: { all: null, data: "all", mid: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "write" },
  ],
};
