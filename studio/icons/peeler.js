// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "peeler", label: "Peeler", group: "Kitchen things", story: "One long curl", color: "#FF8A3D", accent: "#A3B1CC",
  body: "metal", size: 0.3,
  glass: { front: ["handle"], back: ["blade", "edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M15.29 20.91 Q17.2 20.32 16.61 18.41 L15 13.17 Q14.11 10.3 17.11 10.3 L30.89 10.3 Q33.89 10.3 33 13.17 L31.39 18.41 Q30.8 20.32 32.71 20.91 L33.29 21.09 Q35.2 21.68 35.79 19.76 L39.23 8.57 Q40.11 5.7 37.11 5.7 L10.89 5.7 Q7.89 5.7 8.77 8.57 L12.21 19.76 Q12.8 21.68 14.71 21.09 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M15.29 20.91 Q17.2 20.32 16.61 18.41 L15 13.17 Q14.11 10.3 17.11 10.3 L30.89 10.3 Q33.89 10.3 33 13.17 L31.39 18.41 Q30.8 20.32 32.71 20.91 L33.29 21.09 Q35.2 21.68 35.79 19.76 L39.23 8.57 Q40.11 5.7 37.11 5.7 L10.89 5.7 Q7.89 5.7 8.77 8.57 L12.21 19.76 Q12.8 21.68 14.71 21.09 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M14 17 A2 2 0 0 1 14 13 L34 13 A2 2 0 0 1 34 17 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M14 17 A2 2 0 0 1 14 13 L34 13 A2 2 0 0 1 34 17 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="handle">
    <path class="sh" d="M14 21 H34 L29.4 27 V41 A3.4 3.4 0 0 1 26 44.4 H22 A3.4 3.4 0 0 1 18.6 41 V27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14 21 H34 L29.4 27 V41 A3.4 3.4 0 0 1 26 44.4 H22 A3.4 3.4 0 0 1 18.6 41 V27 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M15.29 20.91 Q17.2 20.32 16.61 18.41 L15 13.17 Q14.11 10.3 17.11 10.3 L30.89 10.3 Q33.89 10.3 33 13.17 L31.39 18.41 Q30.8 20.32 32.71 20.91 L33.29 21.09 Q35.2 21.68 35.79 19.76 L39.23 8.57 Q40.11 5.7 37.11 5.7 L10.89 5.7 Q7.89 5.7 8.77 8.57 L12.21 19.76 Q12.8 21.68 14.71 21.09 Z"/>
    <path d="M15.29 20.91 Q17.2 20.32 16.61 18.41 L15 13.17 Q14.11 10.3 17.11 10.3 L30.89 10.3 Q33.89 10.3 33 13.17 L31.39 18.41 Q30.8 20.32 32.71 20.91 L33.29 21.09 Q35.2 21.68 35.79 19.76 L39.23 8.57 Q40.11 5.7 37.11 5.7 L10.89 5.7 Q7.89 5.7 8.77 8.57 L12.21 19.76 Q12.8 21.68 14.71 21.09 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M14 17 A2 2 0 0 1 14 13 L34 13 A2 2 0 0 1 34 17 Z"/>
    <path d="M14 17 A2 2 0 0 1 14 13 L34 13 A2 2 0 0 1 34 17 Z"/>
    </g>
    <g data-part="handle">
    <path class="gap" d="M14 21 H34 L29.4 27 V41 A3.4 3.4 0 0 1 26 44.4 H22 A3.4 3.4 0 0 1 18.6 41 V27 Z"/>
    <path d="M14 21 H34 L29.4 27 V41 A3.4 3.4 0 0 1 26 44.4 H22 A3.4 3.4 0 0 1 18.6 41 V27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s ac" d="M15.29 20.91 Q17.2 20.32 16.61 18.41 L15 13.17 Q14.11 10.3 17.11 10.3 L30.89 10.3 Q33.89 10.3 33 13.17 L31.39 18.41 Q30.8 20.32 32.71 20.91 L33.29 21.09 Q35.2 21.68 35.79 19.76 L39.23 8.57 Q40.11 5.7 37.11 5.7 L10.89 5.7 Q7.89 5.7 8.77 8.57 L12.21 19.76 Q12.8 21.68 14.71 21.09 Z"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M14 17 A2 2 0 0 1 14 13 L34 13 A2 2 0 0 1 34 17 Z"/>
    </g>
    <g data-part="handle">
    <path class="s" d="M14 21 H34 L29.4 27 V41 A3.4 3.4 0 0 1 26 44.4 H22 A3.4 3.4 0 0 1 18.6 41 V27 Z"/>
    </g>
    </g>`,
  pen: { 0: "M15 21 L12.18 11.82 Q11 8 15 8 L33 8 Q37 8 35.82 11.82 L33 21", 1: "M13.5 15 L34.5 15", 2: [29.6, 6.2] },
  parts: { all: null, blade: "all", edge: "all", handle: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "rasp" },
  ],
};
