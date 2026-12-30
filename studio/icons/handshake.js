// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "handshake", label: "Handshake", group: "Hands", story: "Two hands meet and shake", color: "#FFB067", accent: "#5B7CFF",
  body: "creature", size: 0.9,
  glass: { front: ["hand"], back: ["cuffs", "grip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cuffs">
    <path class="sh" d="M3.12 14.93 Q2.6 13 4.47 12.3 L7.73 11.1 Q9.6 10.4 10.13 12.33 L13.87 26.07 Q14.4 28 12.56 28.79 L9.24 30.21 Q7.4 31 6.88 29.07 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M3.12 14.93 Q2.6 13 4.47 12.3 L7.73 11.1 Q9.6 10.4 10.13 12.33 L13.87 26.07 Q14.4 28 12.56 28.79 L9.24 30.21 Q7.4 31 6.88 29.07 Z" fill="#5B7CFF"/>
    <path class="sh" d="M44.88 14.93 Q45.4 13 43.53 12.3 L40.27 11.1 Q38.4 10.4 37.87 12.33 L34.13 26.07 Q33.6 28 35.44 28.79 L38.76 30.21 Q40.6 31 41.12 29.07 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M44.88 14.93 Q45.4 13 43.53 12.3 L40.27 11.1 Q38.4 10.4 37.87 12.33 L34.13 26.07 Q33.6 28 35.44 28.79 L38.76 30.21 Q40.6 31 41.12 29.07 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M11.6 14 C17 11 21 12.4 24 14 C28 11.6 32.6 11.4 36.6 14 L33 27.4 L25 36.4 A4.6 4.6 0 0 1 18.4 36.4 L15 32.6 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M11.6 14 C17 11 21 12.4 24 14 C28 11.6 32.6 11.4 36.6 14 L33 27.4 L25 36.4 A4.6 4.6 0 0 1 18.4 36.4 L15 32.6 Z" fill="#FFB067"/>
    </g>
    <g data-part="grip">
    <path class="sh" d="M24 14 L17.6 20.4 A3.4 3.4 0 0 0 22.4 25.2 L26 22 L35.4 30 A3.6 3.6 0 0 1 30.4 35.2 L25.4 31" fill="#b06b43" transform="translate(0 1.6)"/>
    <path d="M24 14 L17.6 20.4 A3.4 3.4 0 0 0 22.4 25.2 L26 22 L35.4 30 A3.6 3.6 0 0 1 30.4 35.2 L25.4 31" fill="#E88A4A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cuffs">
    <path class="gap" d="M3.12 14.93 Q2.6 13 4.47 12.3 L7.73 11.1 Q9.6 10.4 10.13 12.33 L13.87 26.07 Q14.4 28 12.56 28.79 L9.24 30.21 Q7.4 31 6.88 29.07 Z"/>
    <path d="M3.12 14.93 Q2.6 13 4.47 12.3 L7.73 11.1 Q9.6 10.4 10.13 12.33 L13.87 26.07 Q14.4 28 12.56 28.79 L9.24 30.21 Q7.4 31 6.88 29.07 Z"/>
    <path class="gap" d="M44.88 14.93 Q45.4 13 43.53 12.3 L40.27 11.1 Q38.4 10.4 37.87 12.33 L34.13 26.07 Q33.6 28 35.44 28.79 L38.76 30.21 Q40.6 31 41.12 29.07 Z"/>
    <path d="M44.88 14.93 Q45.4 13 43.53 12.3 L40.27 11.1 Q38.4 10.4 37.87 12.33 L34.13 26.07 Q33.6 28 35.44 28.79 L38.76 30.21 Q40.6 31 41.12 29.07 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M11.6 14 C17 11 21 12.4 24 14 C28 11.6 32.6 11.4 36.6 14 L33 27.4 L25 36.4 A4.6 4.6 0 0 1 18.4 36.4 L15 32.6 Z"/>
    <path d="M11.6 14 C17 11 21 12.4 24 14 C28 11.6 32.6 11.4 36.6 14 L33 27.4 L25 36.4 A4.6 4.6 0 0 1 18.4 36.4 L15 32.6 Z"/>
    </g>
    <g data-part="grip">
    <path class="gap" d="M24 14 L17.6 20.4 A3.4 3.4 0 0 0 22.4 25.2 L26 22 L35.4 30 A3.6 3.6 0 0 1 30.4 35.2 L25.4 31"/>
    <path d="M24 14 L17.6 20.4 A3.4 3.4 0 0 0 22.4 25.2 L26 22 L35.4 30 A3.6 3.6 0 0 1 30.4 35.2 L25.4 31"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cuffs">
    <path class="s ac" d="M3.12 14.93 Q2.6 13 4.47 12.3 L7.73 11.1 Q9.6 10.4 10.13 12.33 L13.87 26.07 Q14.4 28 12.56 28.79 L9.24 30.21 Q7.4 31 6.88 29.07 Z"/>
    <path class="s ac" d="M44.88 14.93 Q45.4 13 43.53 12.3 L40.27 11.1 Q38.4 10.4 37.87 12.33 L34.13 26.07 Q33.6 28 35.44 28.79 L38.76 30.21 Q40.6 31 41.12 29.07 Z"/>
    </g>
    <g data-part="hand">
    <path class="s" d="M11.6 14 C17 11 21 12.4 24 14 C28 11.6 32.6 11.4 36.6 14 L33 27.4 L25 36.4 A4.6 4.6 0 0 1 18.4 36.4 L15 32.6 Z"/>
    </g>
    <g data-part="grip">
    <path class="s ac" d="M24 14 L17.6 20.4 A3.4 3.4 0 0 0 22.4 25.2 L26 22 L35.4 30 A3.6 3.6 0 0 1 30.4 35.2 L25.4 31"/>
    </g>
    </g>`,
  pen: { 2: [55.4, 6.2] },
  parts: { all: null, cuffs: "all", hand: "all", grip: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "cheer" },
  ],
};
