// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-cold", label: "Face cold", group: "Faces", story: "Shivers", color: "#5CC8F5",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#4899c2" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#5CC8F5"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="18" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="18" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M13.6 32 L34.4 32 M17.4 29.4 L17.4 34.6 M21.8 29.4 L21.8 34.6 M26.2 29.4 L26.2 34.6 M30.6 29.4 L30.6 34.6" fill="none" stroke="#5B3306" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="18" r="2.9"/>
    <circle class="ko" cx="31.6" cy="18" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M13.6 32.11 Q13.6 33.51 15 33.51 L33 33.51 Q34.4 33.51 34.4 32.11 L34.4 31.89 Q34.4 30.49 33 30.49 L15 30.49 Q13.6 30.49 13.6 31.89 Z"/>
    <path class="ko" d="M17.29 29.4 Q15.89 29.4 15.89 30.8 L15.89 33.2 Q15.89 34.6 17.29 34.6 L17.51 34.6 Q18.91 34.6 18.91 33.2 L18.91 30.8 Q18.91 29.4 17.51 29.4 Z"/>
    <path class="ko" d="M21.69 29.4 Q20.29 29.4 20.29 30.8 L20.29 33.2 Q20.29 34.6 21.69 34.6 L21.91 34.6 Q23.31 34.6 23.31 33.2 L23.31 30.8 Q23.31 29.4 21.91 29.4 Z"/>
    <path class="ko" d="M26.09 29.4 Q24.69 29.4 24.69 30.8 L24.69 33.2 Q24.69 34.6 26.09 34.6 L26.31 34.6 Q27.71 34.6 27.71 33.2 L27.71 30.8 Q27.71 29.4 26.31 29.4 Z"/>
    <path class="ko" d="M30.49 29.4 Q29.09 29.4 29.09 30.8 L29.09 33.2 Q29.09 34.6 30.49 34.6 L30.71 34.6 Q32.11 34.6 32.11 33.2 L32.11 30.8 Q32.11 29.4 30.71 29.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="18" r="2.46"/>
    <circle class="dot" cx="31.6" cy="18" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M13.6 32 L34.4 32 M17.4 29.4 L17.4 34.6 M21.8 29.4 L21.8 34.6 M26.2 29.4 L26.2 34.6 M30.6 29.4 L30.6 34.6"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "ice" },
  ],
};
