// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "football-goal", label: "Football goal", group: "Sports", story: "The net ripples", color: "#4A90FF", accent: "#C9D6EE",
  body: "metal", size: 5,
  glass: { front: ["net"], back: ["frame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="net">
    <path class="sh" d="M9 11 H39 V40 H9 Z" fill="#99a4bd" transform="translate(0 1.6)"/>
    <path d="M9 11 H39 V40 H9 Z" fill="#C9D6EE"/>
    <path d="M16 12 L16 39 M24 12 L24 39 M32 12 L32 39 M10 20 L38 20 M10 30 L38 30" fill="none" stroke="#99a4bd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="frame">
    <path class="sh" d="M6.3 43 Q8.7 43 8.7 40.6 L8.7 12.1 Q8.7 10.7 10.1 10.7 L37.9 10.7 Q39.3 10.7 39.3 12.1 L39.3 40.6 Q39.3 43 41.7 43 L42.3 43 Q44.7 43 44.7 40.6 L44.7 6.7 Q44.7 5.3 43.3 5.3 L4.7 5.3 Q3.3 5.3 3.3 6.7 L3.3 40.6 Q3.3 43 5.7 43 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.3 43 Q8.7 43 8.7 40.6 L8.7 12.1 Q8.7 10.7 10.1 10.7 L37.9 10.7 Q39.3 10.7 39.3 12.1 L39.3 40.6 Q39.3 43 41.7 43 L42.3 43 Q44.7 43 44.7 40.6 L44.7 6.7 Q44.7 5.3 43.3 5.3 L4.7 5.3 Q3.3 5.3 3.3 6.7 L3.3 40.6 Q3.3 43 5.7 43 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="net">
    <path class="gap" d="M9 11 H39 V40 H9 Z"/>
    <path d="M9 11 H39 V40 H9 Z"/>
    <path class="ko" d="M15.91 12 Q14.81 12 14.81 13.1 L14.81 37.9 Q14.81 39 15.91 39 L16.09 39 Q17.19 39 17.19 37.9 L17.19 13.1 Q17.19 12 16.09 12 Z"/>
    <path class="ko" d="M23.91 12 Q22.81 12 22.81 13.1 L22.81 37.9 Q22.81 39 23.91 39 L24.09 39 Q25.19 39 25.19 37.9 L25.19 13.1 Q25.19 12 24.09 12 Z"/>
    <path class="ko" d="M31.91 12 Q30.81 12 30.81 13.1 L30.81 37.9 Q30.81 39 31.91 39 L32.09 39 Q33.19 39 33.19 37.9 L33.19 13.1 Q33.19 12 32.09 12 Z"/>
    <path class="ko" d="M10 20.09 Q10 21.19 11.1 21.19 L36.9 21.19 Q38 21.19 38 20.09 L38 19.91 Q38 18.81 36.9 18.81 L11.1 18.81 Q10 18.81 10 19.91 Z"/>
    <path class="ko" d="M10 30.09 Q10 31.19 11.1 31.19 L36.9 31.19 Q38 31.19 38 30.09 L38 29.91 Q38 28.81 36.9 28.81 L11.1 28.81 Q10 28.81 10 29.91 Z"/>
    </g>
    <g data-part="frame">
    <path class="gap" d="M6.3 43 Q8.7 43 8.7 40.6 L8.7 12.1 Q8.7 10.7 10.1 10.7 L37.9 10.7 Q39.3 10.7 39.3 12.1 L39.3 40.6 Q39.3 43 41.7 43 L42.3 43 Q44.7 43 44.7 40.6 L44.7 6.7 Q44.7 5.3 43.3 5.3 L4.7 5.3 Q3.3 5.3 3.3 6.7 L3.3 40.6 Q3.3 43 5.7 43 Z"/>
    <path d="M6.3 43 Q8.7 43 8.7 40.6 L8.7 12.1 Q8.7 10.7 10.1 10.7 L37.9 10.7 Q39.3 10.7 39.3 12.1 L39.3 40.6 Q39.3 43 41.7 43 L42.3 43 Q44.7 43 44.7 40.6 L44.7 6.7 Q44.7 5.3 43.3 5.3 L4.7 5.3 Q3.3 5.3 3.3 6.7 L3.3 40.6 Q3.3 43 5.7 43 Z"/>
    </g>`,
  line: `
    <g data-part="net">
    <path class="s ac" d="M9 11 H39 V40 H9 Z"/>
    <path d="M16 12 L16 39 M24 12 L24 39 M32 12 L32 39 M10 20 L38 20 M10 30 L38 30"/>
    </g>
    <g data-part="frame">
    <path class="s" d="M6.3 43 Q8.7 43 8.7 40.6 L8.7 12.1 Q8.7 10.7 10.1 10.7 L37.9 10.7 Q39.3 10.7 39.3 12.1 L39.3 40.6 Q39.3 43 41.7 43 L42.3 43 Q44.7 43 44.7 40.6 L44.7 6.7 Q44.7 5.3 43.3 5.3 L4.7 5.3 Q3.3 5.3 3.3 6.7 L3.3 40.6 Q3.3 43 5.7 43 Z"/>
    </g>`,
  pen: { 2: "M6 43 L6 8 L42 8 L42 43" },
  parts: { net: null, frame: null },
  motion: [
    { verb: "press", part: "net", depth: 2, sfx: "cheer" },
  ],
};
