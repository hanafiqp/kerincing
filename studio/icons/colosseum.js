// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "colosseum", label: "Colosseum", group: "Buildings", story: "The crowd roars", color: "#D9A566",
  body: "stone", size: 6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M4 18 C4 12 13 8 24 8 C31 8 36 9.4 39.4 11.8 L37 16 L44 20 V38 C40 41.6 33 43.6 24 43.6 C15 43.6 8 41.6 4 38 Z" fill="#a57f58" transform="translate(0 1.6)"/>
    <path d="M4 18 C4 12 13 8 24 8 C31 8 36 9.4 39.4 11.8 L37 16 L44 20 V38 C40 41.6 33 43.6 24 43.6 C15 43.6 8 41.6 4 38 Z" fill="#D9A566"/>
    <path d="M4.6 34 L14 36.4 L24 37 L34 36.4 L43.4 34" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9 30 V23.7 A2.7 2.7 0 0 1 14.4 23.7 V30 Z" fill="#26315C"/>
    <path d="M17.4 31.6 V25.3 A2.7 2.7 0 0 1 22.8 25.3 V31.6 Z" fill="#26315C"/>
    <path d="M26 31.6 V25.3 A2.7 2.7 0 0 1 31.4 25.3 V31.6 Z" fill="#26315C"/>
    <path d="M34.4 30 V23.7 A2.7 2.7 0 0 1 39.8 23.7 V30 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M4 18 C4 12 13 8 24 8 C31 8 36 9.4 39.4 11.8 L37 16 L44 20 V38 C40 41.6 33 43.6 24 43.6 C15 43.6 8 41.6 4 38 Z"/>
    <path d="M4 18 C4 12 13 8 24 8 C31 8 36 9.4 39.4 11.8 L37 16 L44 20 V38 C40 41.6 33 43.6 24 43.6 C15 43.6 8 41.6 4 38 Z"/>
    <path class="ko" d="M4.57 34.1 Q4.25 35.36 5.51 35.68 L13.01 37.6 Q13.78 37.79 14.58 37.84 L23.2 38.36 Q24 38.41 24.8 38.36 L33.42 37.84 Q34.22 37.79 34.99 37.6 L42.49 35.68 Q43.75 35.36 43.43 34.1 L43.37 33.9 Q43.05 32.64 41.79 32.96 L34.56 34.81 Q33.78 35.01 32.98 35.05 L24.8 35.55 Q24 35.59 23.2 35.55 L15.02 35.05 Q14.22 35.01 13.44 34.81 L6.21 32.96 Q4.95 32.64 4.63 33.9 Z"/>
    <path class="ko" d="M9 30 V23.7 A2.7 2.7 0 0 1 14.4 23.7 V30 Z"/>
    <path class="ko" d="M17.4 31.6 V25.3 A2.7 2.7 0 0 1 22.8 25.3 V31.6 Z"/>
    <path class="ko" d="M26 31.6 V25.3 A2.7 2.7 0 0 1 31.4 25.3 V31.6 Z"/>
    <path class="ko" d="M34.4 30 V23.7 A2.7 2.7 0 0 1 39.8 23.7 V30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M4 18 C4 12 13 8 24 8 C31 8 36 9.4 39.4 11.8 L37 16 L44 20 V38 C40 41.6 33 43.6 24 43.6 C15 43.6 8 41.6 4 38 Z"/>
    <path d="M4.6 34 L14 36.4 L24 37 L34 36.4 L43.4 34"/>
    <path class="s lt" d="M9 30 V23.7 A2.7 2.7 0 0 1 14.4 23.7 V30 Z"/>
    <path class="s lt" d="M17.4 31.6 V25.3 A2.7 2.7 0 0 1 22.8 25.3 V31.6 Z"/>
    <path class="s lt" d="M26 31.6 V25.3 A2.7 2.7 0 0 1 31.4 25.3 V31.6 Z"/>
    <path class="s lt" d="M34.4 30 V23.7 A2.7 2.7 0 0 1 39.8 23.7 V30 Z"/>
    </g>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "cheer" },
  ],
};
