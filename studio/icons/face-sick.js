// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-sick", label: "Face sick", group: "Faces", story: "Burps a green bubble", color: "#8CCB3F",
  body: "creature", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6c9b3b" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8CCB3F"/>
    </g>
    <g data-part="eyes">
    <path d="M13.6 16.8 L19.2 22.4 M19.2 16.8 L13.6 22.4 M28.8 16.8 L34.4 22.4 M34.4 16.8 L28.8 22.4" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mouth">
    <path d="M16.4 33.4 L20.2 31 L24 33.4 L27.8 31 L31.6 33.4" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M13.5 16.9 Q12.3 18.1 13.5 19.3 L16.7 22.5 Q17.9 23.7 19.1 22.5 L19.3 22.3 Q20.5 21.1 19.3 19.9 L16.1 16.7 Q14.9 15.5 13.7 16.7 Z"/>
    <path class="ko" d="M19.1 16.7 Q17.9 15.5 16.7 16.7 L13.5 19.9 Q12.3 21.1 13.5 22.3 L13.7 22.5 Q14.9 23.7 16.1 22.5 L19.3 19.3 Q20.5 18.1 19.3 16.9 Z"/>
    <path class="ko" d="M28.7 16.9 Q27.5 18.1 28.7 19.3 L31.9 22.5 Q33.1 23.7 34.3 22.5 L34.5 22.3 Q35.7 21.1 34.5 19.9 L31.3 16.7 Q30.1 15.5 28.9 16.7 Z"/>
    <path class="ko" d="M34.3 16.7 Q33.1 15.5 31.9 16.7 L28.7 19.9 Q27.5 21.1 28.7 22.3 L28.9 22.5 Q30.1 23.7 31.3 22.5 L34.5 19.3 Q35.7 18.1 34.5 16.9 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M16.49 33.54 Q17.38 34.95 18.79 34.06 L19.52 33.6 Q20.2 33.17 20.88 33.6 L23.32 35.14 Q24 35.57 24.68 35.14 L27.12 33.6 Q27.8 33.17 28.48 33.6 L29.21 34.06 Q30.62 34.95 31.51 33.54 L31.67 33.29 Q32.58 31.85 31.14 30.94 L28.48 29.26 Q27.8 28.83 27.12 29.26 L24.68 30.8 Q24 31.23 23.32 30.8 L20.88 29.26 Q20.2 28.83 19.52 29.26 L16.86 30.94 Q15.42 31.85 16.33 33.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path d="M13.6 16.8 L19.2 22.4 M19.2 16.8 L13.6 22.4 M28.8 16.8 L34.4 22.4 M34.4 16.8 L28.8 22.4"/>
    </g>
    <g data-part="mouth">
    <path d="M16.4 33.4 L20.2 31 L24 33.4 L27.8 31 L31.6 33.4"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
