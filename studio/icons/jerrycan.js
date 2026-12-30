// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jerrycan", label: "Jerrycan", group: "Energy", story: "Glugs into the tank", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 1.4,
  glass: { front: ["can"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M8 6 H13 A2 2 0 0 1 15 8 V11 A2 2 0 0 1 13 13 H8 A2 2 0 0 1 6 11 V8 A2 2 0 0 1 8 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 6 H13 A2 2 0 0 1 15 8 V11 A2 2 0 0 1 13 13 H8 A2 2 0 0 1 6 11 V8 A2 2 0 0 1 8 6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="can">
    <path class="sh" d="M18 5 H35 A4 4 0 0 1 39 9 V40.4 A4 4 0 0 1 35 44.4 H11 A4 4 0 0 1 7 40.4 V16 Z M20 9.6 L16.4 13.6 H34 V9.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18 5 H35 A4 4 0 0 1 39 9 V40.4 A4 4 0 0 1 35 44.4 H11 A4 4 0 0 1 7 40.4 V16 Z M20 9.6 L16.4 13.6 H34 V9.6 Z" fill="#FF5263"/>
    <path d="M14 21 L32 38 M32 21 L14 38" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M8 6 H13 A2 2 0 0 1 15 8 V11 A2 2 0 0 1 13 13 H8 A2 2 0 0 1 6 11 V8 A2 2 0 0 1 8 6 Z"/>
    <path d="M8 6 H13 A2 2 0 0 1 15 8 V11 A2 2 0 0 1 13 13 H8 A2 2 0 0 1 6 11 V8 A2 2 0 0 1 8 6 Z"/>
    </g>
    <g data-part="can">
    <path class="gap" d="M18 5 H35 A4 4 0 0 1 39 9 V40.4 A4 4 0 0 1 35 44.4 H11 A4 4 0 0 1 7 40.4 V16 Z M20 9.6 L16.4 13.6 H34 V9.6 Z"/>
    <path d="M18 5 H35 A4 4 0 0 1 39 9 V40.4 A4 4 0 0 1 35 44.4 H11 A4 4 0 0 1 7 40.4 V16 Z M20 9.6 L16.4 13.6 H34 V9.6 Z"/>
    <path class="ko" d="M13.93 21.08 Q13.04 22.02 13.98 22.91 L30.09 38.13 Q31.04 39.02 31.93 38.08 L32.07 37.92 Q32.96 36.98 32.02 36.09 L15.91 20.87 Q14.96 19.98 14.07 20.92 Z"/>
    <path class="ko" d="M31.93 20.92 Q31.04 19.98 30.09 20.87 L13.98 36.09 Q13.04 36.98 13.93 37.92 L14.07 38.08 Q14.96 39.02 15.91 38.13 L32.02 22.91 Q32.96 22.02 32.07 21.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M8 6 H13 A2 2 0 0 1 15 8 V11 A2 2 0 0 1 13 13 H8 A2 2 0 0 1 6 11 V8 A2 2 0 0 1 8 6 Z"/>
    </g>
    <g data-part="can">
    <path class="s" d="M18 5 H35 A4 4 0 0 1 39 9 V40.4 A4 4 0 0 1 35 44.4 H11 A4 4 0 0 1 7 40.4 V16 Z M20 9.6 L16.4 13.6 H34 V9.6 Z"/>
    <path d="M14 21 L32 38 M32 21 L14 38"/>
    </g>
    </g>`,
  pen: {},
  parts: { all: null, cap: "all", can: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [36, 44], amp: 9, cycles: 2, tone: "none", sfx: "bubble" },
  ],
};
