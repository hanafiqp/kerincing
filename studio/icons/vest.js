// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vest", label: "Vest", group: "Clothing", story: "Buttons up", color: "#2FC274",
  body: "cloth", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="vest">
    <path class="sh" d="M12 4 H18 L24 20 L30 4 H36 L40 14 L39 40 L30 44 L24 39 L18 44 L9 40 L8 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 4 H18 L24 20 L30 4 H36 L40 14 L39 40 L30 44 L24 39 L18 44 L9 40 L8 14 Z" fill="#2FC274"/>
    <path d="M13 32 L18 32 M30 32 L35 32" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="26" r="1.8" fill="#fff"/>
    <circle cx="24" cy="33" r="1.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="vest">
    <path class="gap" d="M12 4 H18 L24 20 L30 4 H36 L40 14 L39 40 L30 44 L24 39 L18 44 L9 40 L8 14 Z"/>
    <path d="M12 4 H18 L24 20 L30 4 H36 L40 14 L39 40 L30 44 L24 39 L18 44 L9 40 L8 14 Z"/>
    <path class="ko" d="M13 32.1 Q13 33.4 14.3 33.4 L16.7 33.4 Q18 33.4 18 32.1 L18 31.9 Q18 30.6 16.7 30.6 L14.3 30.6 Q13 30.6 13 31.9 Z"/>
    <path class="ko" d="M30 32.1 Q30 33.4 31.3 33.4 L33.7 33.4 Q35 33.4 35 32.1 L35 31.9 Q35 30.6 33.7 30.6 L31.3 30.6 Q30 30.6 30 31.9 Z"/>
    <circle class="ko" cx="24" cy="26" r="1.8"/>
    <circle class="ko" cx="24" cy="33" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="vest">
    <path class="s" d="M12 4 H18 L24 20 L30 4 H36 L40 14 L39 40 L30 44 L24 39 L18 44 L9 40 L8 14 Z"/>
    <path d="M13 32 L18 32 M30 32 L35 32"/>
    <circle class="dot" cx="24" cy="26" r="1.53"/>
    <circle class="dot" cx="24" cy="33" r="1.53"/>
    </g>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { all: null, vest: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "click" },
  ],
};
