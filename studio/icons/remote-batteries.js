// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "remote-batteries", label: "Remote batteries", group: "Everyday things", story: "Two fresh ones", color: "#2FC274", accent: "#FFBE2E",
  body: "metal", size: 0.2,
  glass: { front: ["left", "right"], back: [], top: ["signs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="left">
    <path class="sh" d="M10 9 H18 A3 3 0 0 1 21 12 V41 A3 3 0 0 1 18 44 H10 A3 3 0 0 1 7 41 V12 A3 3 0 0 1 10 9 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 9 H18 A3 3 0 0 1 21 12 V41 A3 3 0 0 1 18 44 H10 A3 3 0 0 1 7 41 V12 A3 3 0 0 1 10 9 Z" fill="#2FC274"/>
    <path class="sh" d="M12.6 4 H15.4 A1.6 1.6 0 0 1 17 5.6 V9.4 A1.6 1.6 0 0 1 15.4 11 H12.6 A1.6 1.6 0 0 1 11 9.4 V5.6 A1.6 1.6 0 0 1 12.6 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12.6 4 H15.4 A1.6 1.6 0 0 1 17 5.6 V9.4 A1.6 1.6 0 0 1 15.4 11 H12.6 A1.6 1.6 0 0 1 11 9.4 V5.6 A1.6 1.6 0 0 1 12.6 4 Z" fill="#2FC274"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M30 9 H38 A3 3 0 0 1 41 12 V41 A3 3 0 0 1 38 44 H30 A3 3 0 0 1 27 41 V12 A3 3 0 0 1 30 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M30 9 H38 A3 3 0 0 1 41 12 V41 A3 3 0 0 1 38 44 H30 A3 3 0 0 1 27 41 V12 A3 3 0 0 1 30 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32.6 4 H35.4 A1.6 1.6 0 0 1 37 5.6 V9.4 A1.6 1.6 0 0 1 35.4 11 H32.6 A1.6 1.6 0 0 1 31 9.4 V5.6 A1.6 1.6 0 0 1 32.6 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32.6 4 H35.4 A1.6 1.6 0 0 1 37 5.6 V9.4 A1.6 1.6 0 0 1 35.4 11 H32.6 A1.6 1.6 0 0 1 31 9.4 V5.6 A1.6 1.6 0 0 1 32.6 4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="signs">
    <path d="M10.6 26 L17.4 26 M14 22.6 L14 29.4 M30.6 26 L37.4 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="left">
    <path class="gap" d="M10 9 H18 A3 3 0 0 1 21 12 V41 A3 3 0 0 1 18 44 H10 A3 3 0 0 1 7 41 V12 A3 3 0 0 1 10 9 Z"/>
    <path d="M10 9 H18 A3 3 0 0 1 21 12 V41 A3 3 0 0 1 18 44 H10 A3 3 0 0 1 7 41 V12 A3 3 0 0 1 10 9 Z"/>
    <path class="gap" d="M12.6 4 H15.4 A1.6 1.6 0 0 1 17 5.6 V9.4 A1.6 1.6 0 0 1 15.4 11 H12.6 A1.6 1.6 0 0 1 11 9.4 V5.6 A1.6 1.6 0 0 1 12.6 4 Z"/>
    <path d="M12.6 4 H15.4 A1.6 1.6 0 0 1 17 5.6 V9.4 A1.6 1.6 0 0 1 15.4 11 H12.6 A1.6 1.6 0 0 1 11 9.4 V5.6 A1.6 1.6 0 0 1 12.6 4 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M30 9 H38 A3 3 0 0 1 41 12 V41 A3 3 0 0 1 38 44 H30 A3 3 0 0 1 27 41 V12 A3 3 0 0 1 30 9 Z"/>
    <path d="M30 9 H38 A3 3 0 0 1 41 12 V41 A3 3 0 0 1 38 44 H30 A3 3 0 0 1 27 41 V12 A3 3 0 0 1 30 9 Z"/>
    <path class="gap" d="M32.6 4 H35.4 A1.6 1.6 0 0 1 37 5.6 V9.4 A1.6 1.6 0 0 1 35.4 11 H32.6 A1.6 1.6 0 0 1 31 9.4 V5.6 A1.6 1.6 0 0 1 32.6 4 Z"/>
    <path d="M32.6 4 H35.4 A1.6 1.6 0 0 1 37 5.6 V9.4 A1.6 1.6 0 0 1 35.4 11 H32.6 A1.6 1.6 0 0 1 31 9.4 V5.6 A1.6 1.6 0 0 1 32.6 4 Z"/>
    </g>
    <g data-part="signs">
    <path class="ko" d="M10.6 26.12 Q10.6 27.62 12.1 27.62 L15.9 27.62 Q17.4 27.62 17.4 26.12 L17.4 25.88 Q17.4 24.38 15.9 24.38 L12.1 24.38 Q10.6 24.38 10.6 25.88 Z"/>
    <path class="ko" d="M13.88 22.6 Q12.38 22.6 12.38 24.1 L12.38 27.9 Q12.38 29.4 13.88 29.4 L14.12 29.4 Q15.62 29.4 15.62 27.9 L15.62 24.1 Q15.62 22.6 14.12 22.6 Z"/>
    <path class="ko" d="M30.6 26.12 Q30.6 27.62 32.1 27.62 L35.9 27.62 Q37.4 27.62 37.4 26.12 L37.4 25.88 Q37.4 24.38 35.9 24.38 L32.1 24.38 Q30.6 24.38 30.6 25.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="left">
    <path class="s" d="M10 9 H18 A3 3 0 0 1 21 12 V41 A3 3 0 0 1 18 44 H10 A3 3 0 0 1 7 41 V12 A3 3 0 0 1 10 9 Z"/>
    <path class="s" d="M12.6 4 H15.4 A1.6 1.6 0 0 1 17 5.6 V9.4 A1.6 1.6 0 0 1 15.4 11 H12.6 A1.6 1.6 0 0 1 11 9.4 V5.6 A1.6 1.6 0 0 1 12.6 4 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M30 9 H38 A3 3 0 0 1 41 12 V41 A3 3 0 0 1 38 44 H30 A3 3 0 0 1 27 41 V12 A3 3 0 0 1 30 9 Z"/>
    <path class="s ac" d="M32.6 4 H35.4 A1.6 1.6 0 0 1 37 5.6 V9.4 A1.6 1.6 0 0 1 35.4 11 H32.6 A1.6 1.6 0 0 1 31 9.4 V5.6 A1.6 1.6 0 0 1 32.6 4 Z"/>
    </g>
    <g data-part="signs">
    <path d="M10.6 26 L17.4 26 M14 22.6 L14 29.4 M30.6 26 L37.4 26"/>
    </g>
    </g>`,
  pen: { 0: [15.8, 6.6], 2: [15.8, 6.6] },
  parts: { all: null, left: "all", right: "all", signs: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "click" },
  ],
};
