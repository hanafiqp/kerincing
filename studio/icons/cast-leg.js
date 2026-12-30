// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cast-leg", label: "Cast leg", group: "Medicine", story: "Signed by friends", color: "#A3B1CC", accent: "#FF8A3D",
  body: "stone", size: 1.4,
  glass: { front: ["cast"], back: ["toes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="toes">
    <path class="sh" d="M37.2 36.6 A3.2 3.2 0 1 0 43.6 36.6 A3.2 3.2 0 1 0 37.2 36.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M37.2 36.6 A3.2 3.2 0 1 0 43.6 36.6 A3.2 3.2 0 1 0 37.2 36.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M33 33 A3 3 0 1 0 39 33 A3 3 0 1 0 33 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33 33 A3 3 0 1 0 39 33 A3 3 0 1 0 33 33 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="cast">
    <path class="sh" d="M12 4 H27 V25 C33 26 38 30 38 36 V40 A4 4 0 0 1 34 44 H13 A4 4 0 0 1 9 40 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M12 4 H27 V25 C33 26 38 30 38 36 V40 A4 4 0 0 1 34 44 H13 A4 4 0 0 1 9 40 Z" fill="#A3B1CC"/>
    <path d="M12 13 L26 13 M11 23 L25 23 M20 34 L33 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="toes">
    <path class="gap" d="M37.2 36.6 A3.2 3.2 0 1 0 43.6 36.6 A3.2 3.2 0 1 0 37.2 36.6 Z"/>
    <path d="M37.2 36.6 A3.2 3.2 0 1 0 43.6 36.6 A3.2 3.2 0 1 0 37.2 36.6 Z"/>
    <path class="gap" d="M33 33 A3 3 0 1 0 39 33 A3 3 0 1 0 33 33 Z"/>
    <path d="M33 33 A3 3 0 1 0 39 33 A3 3 0 1 0 33 33 Z"/>
    </g>
    <g data-part="cast">
    <path class="gap" d="M12 4 H27 V25 C33 26 38 30 38 36 V40 A4 4 0 0 1 34 44 H13 A4 4 0 0 1 9 40 Z"/>
    <path d="M12 4 H27 V25 C33 26 38 30 38 36 V40 A4 4 0 0 1 34 44 H13 A4 4 0 0 1 9 40 Z"/>
    <path class="ko" d="M12 13.1 Q12 14.4 13.3 14.4 L24.7 14.4 Q26 14.4 26 13.1 L26 12.9 Q26 11.6 24.7 11.6 L13.3 11.6 Q12 11.6 12 12.9 Z"/>
    <path class="ko" d="M11 23.1 Q11 24.4 12.3 24.4 L23.7 24.4 Q25 24.4 25 23.1 L25 22.9 Q25 21.6 23.7 21.6 L12.3 21.6 Q11 21.6 11 22.9 Z"/>
    <path class="ko" d="M20 34.1 Q20 35.4 21.3 35.4 L31.7 35.4 Q33 35.4 33 34.1 L33 33.9 Q33 32.6 31.7 32.6 L21.3 32.6 Q20 32.6 20 33.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="toes">
    <path class="s ac" d="M37.2 36.6 A3.2 3.2 0 1 0 43.6 36.6 A3.2 3.2 0 1 0 37.2 36.6 Z"/>
    <path class="s ac" d="M33 33 A3 3 0 1 0 39 33 A3 3 0 1 0 33 33 Z"/>
    </g>
    <g data-part="cast">
    <path class="s" d="M12 4 H27 V25 C33 26 38 30 38 36 V40 A4 4 0 0 1 34 44 H13 A4 4 0 0 1 9 40 Z"/>
    <path d="M12 13 L26 13 M11 23 L25 23 M20 34 L33 34"/>
    </g>
    </g>`,
  pen: { 2: [5.6, 7.4] },
  parts: { all: null, toes: "all", cast: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "chop" },
  ],
};
