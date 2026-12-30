// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "windsock", label: "Windsock", group: "Weather", story: "Fills up with wind", color: "#FF6B3D", accent: "#8C99AA",
  body: "cloth", size: 1.6,
  glass: { front: ["sock"], back: ["pole"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M5.7 5 A2.3 2.3 0 0 1 10.3 5 L10.3 44 A2.3 2.3 0 0 1 5.7 44 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M5.7 5 A2.3 2.3 0 0 1 10.3 5 L10.3 44 A2.3 2.3 0 0 1 5.7 44 Z" fill="#8C99AA"/>
    </g>
    <g data-part="sock">
    <path class="sh" d="M11 8.6 Q11 6 13.56 6.47 L42.03 11.64 Q44 12 44 14 L44 19 Q44 21 42.03 21.36 L13.56 26.53 Q11 27 11 24.4 Z" fill="#c1543a" transform="translate(0 1.6)"/>
    <path d="M11 8.6 Q11 6 13.56 6.47 L42.03 11.64 Q44 12 44 14 L44 19 Q44 21 42.03 21.36 L13.56 26.53 Q11 27 11 24.4 Z" fill="#FF6B3D"/>
    <path d="M20 8 Q20 7.6 20.39 7.67 L27.61 8.93 Q28 9 28 9.4 L28 23.6 Q28 24 27.61 24.07 L20.39 25.33 Q20 25.4 20 25 Z" fill="#ffded4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M5.7 5 A2.3 2.3 0 0 1 10.3 5 L10.3 44 A2.3 2.3 0 0 1 5.7 44 Z"/>
    <path d="M5.7 5 A2.3 2.3 0 0 1 10.3 5 L10.3 44 A2.3 2.3 0 0 1 5.7 44 Z"/>
    </g>
    <g data-part="sock">
    <path class="gap" d="M11 8.6 Q11 6 13.56 6.47 L42.03 11.64 Q44 12 44 14 L44 19 Q44 21 42.03 21.36 L13.56 26.53 Q11 27 11 24.4 Z"/>
    <path d="M11 8.6 Q11 6 13.56 6.47 L42.03 11.64 Q44 12 44 14 L44 19 Q44 21 42.03 21.36 L13.56 26.53 Q11 27 11 24.4 Z"/>
    <path class="ko" d="M20 8 Q20 7.6 20.39 7.67 L27.61 8.93 Q28 9 28 9.4 L28 23.6 Q28 24 27.61 24.07 L20.39 25.33 Q20 25.4 20 25 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M5.7 5 A2.3 2.3 0 0 1 10.3 5 L10.3 44 A2.3 2.3 0 0 1 5.7 44 Z"/>
    </g>
    <g data-part="sock">
    <path class="s" d="M11 8.6 Q11 6 13.56 6.47 L42.03 11.64 Q44 12 44 14 L44 19 Q44 21 42.03 21.36 L13.56 26.53 Q11 27 11 24.4 Z"/>
    <path class="s lt" d="M20 8 Q20 7.6 20.39 7.67 L27.61 8.93 Q28 9 28 9.4 L28 23.6 Q28 24 27.61 24.07 L20.39 25.33 Q20 25.4 20 25 Z"/>
    </g>`,
  pen: { 0: "M8 4.2 L8 44.8", 1: [25.4, 6.7] },
  parts: { pole: null, sock: null },
  motion: [
    { verb: "ring", part: "sock", pivot: [10, 16], amp: 7, cycles: 3, tone: "none", sfx: "wind" },
  ],
};
