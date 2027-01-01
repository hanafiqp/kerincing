// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "room-upgrade", label: "Room upgrade", group: "Hotel desk", story: "Somebody is lucky today", color: "#FF5C93", accent: "#FFBE2E",
  body: "wood", size: 2,
  glass: { front: ["door"], back: [], top: ["sign"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#FF5C93"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M32.98 18.77 Q34.6 17 36.22 18.77 L44.38 27.63 Q46 29.4 43.6 29.4 L42 29.4 Q39.6 29.4 39.6 31.8 L39.6 40.6 Q39.6 43 37.2 43 L32 43 Q29.6 43 29.6 40.6 L29.6 31.8 Q29.6 29.4 27.2 29.4 L25.6 29.4 Q23.2 29.4 24.82 27.63 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32.98 18.77 Q34.6 17 36.22 18.77 L44.38 27.63 Q46 29.4 43.6 29.4 L42 29.4 Q39.6 29.4 39.6 31.8 L39.6 40.6 Q39.6 43 37.2 43 L32 43 Q29.6 43 29.6 40.6 L29.6 31.8 Q29.6 29.4 27.2 29.4 L25.6 29.4 Q23.2 29.4 24.82 27.63 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M32.98 18.77 Q34.6 17 36.22 18.77 L44.38 27.63 Q46 29.4 43.6 29.4 L42 29.4 Q39.6 29.4 39.6 31.8 L39.6 40.6 Q39.6 43 37.2 43 L32 43 Q29.6 43 29.6 40.6 L29.6 31.8 Q29.6 29.4 27.2 29.4 L25.6 29.4 Q23.2 29.4 24.82 27.63 Z"/>
    <path d="M32.98 18.77 Q34.6 17 36.22 18.77 L44.38 27.63 Q46 29.4 43.6 29.4 L42 29.4 Q39.6 29.4 39.6 31.8 L39.6 40.6 Q39.6 43 37.2 43 L32 43 Q29.6 43 29.6 40.6 L29.6 31.8 Q29.6 29.4 27.2 29.4 L25.6 29.4 Q23.2 29.4 24.82 27.63 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M32.98 18.77 Q34.6 17 36.22 18.77 L44.38 27.63 Q46 29.4 43.6 29.4 L42 29.4 Q39.6 29.4 39.6 31.8 L39.6 40.6 Q39.6 43 37.2 43 L32 43 Q29.6 43 29.6 40.6 L29.6 31.8 Q29.6 29.4 27.2 29.4 L25.6 29.4 Q23.2 29.4 24.82 27.63 Z"/>
    </g>`,
  pen: { 0: [24.2, 7.4], 2: "M34.6 19.38 L34.6 41.7 M44.4 28.15 L34.6 19.38 L24.8 28.15" },
  parts: { door: null, sign: null },
  motion: [
    { verb: "slide", part: "sign", by: [0, -4], hold: 50, sfx: "leapup" },
  ],
};
