// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-bib", label: "Baby bib", group: "Baby", story: "Catches the spill", color: "#FF8A3D",
  body: "cloth", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bib">
    <path class="sh" d="M13 4 A3 3 0 0 1 18 7 C16 14 32 14 30 7 A3 3 0 0 1 35 4 C41 9 43 18 43 26 C43 37 35 44.4 24 44.4 C13 44.4 5 37 5 26 C5 18 7 9 13 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 4 A3 3 0 0 1 18 7 C16 14 32 14 30 7 A3 3 0 0 1 35 4 C41 9 43 18 43 26 C43 37 35 44.4 24 44.4 C13 44.4 5 37 5 26 C5 18 7 9 13 4 Z" fill="#FF8A3D"/>
    <path d="M19 33 L24 35.4 L29 33" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18.4" cy="26" r="2.2" fill="#c16b3a"/>
    <circle cx="29.6" cy="26" r="2.2" fill="#c16b3a"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bib">
    <path class="gap" d="M13 4 A3 3 0 0 1 18 7 C16 14 32 14 30 7 A3 3 0 0 1 35 4 C41 9 43 18 43 26 C43 37 35 44.4 24 44.4 C13 44.4 5 37 5 26 C5 18 7 9 13 4 Z"/>
    <path d="M13 4 A3 3 0 0 1 18 7 C16 14 32 14 30 7 A3 3 0 0 1 35 4 C41 9 43 18 43 26 C43 37 35 44.4 24 44.4 C13 44.4 5 37 5 26 C5 18 7 9 13 4 Z"/>
    <path class="ko" d="M18.95 33.09 Q18.39 34.27 19.56 34.83 L23.28 36.61 Q24 36.96 24.72 36.61 L28.44 34.83 Q29.61 34.27 29.05 33.09 L28.95 32.91 Q28.39 31.73 27.22 32.3 L24.72 33.5 Q24 33.84 23.28 33.5 L20.78 32.3 Q19.61 31.73 19.05 32.91 Z"/>
    <circle class="ko" cx="18.4" cy="26" r="2.2"/>
    <circle class="ko" cx="29.6" cy="26" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bib">
    <path class="s" d="M13 4 A3 3 0 0 1 18 7 C16 14 32 14 30 7 A3 3 0 0 1 35 4 C41 9 43 18 43 26 C43 37 35 44.4 24 44.4 C13 44.4 5 37 5 26 C5 18 7 9 13 4 Z"/>
    <path d="M19 33 L24 35.4 L29 33"/>
    <circle class="dot" cx="18.4" cy="26" r="1.87"/>
    <circle class="dot" cx="29.6" cy="26" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, bib: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
