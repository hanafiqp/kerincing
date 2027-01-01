// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "early-check-in", label: "Early check in", group: "Hotel desk", story: "Here before the sun", color: "#FF8A3D", accent: "#FFBE2E",
  body: "wood", size: 2,
  glass: { front: ["door"], back: [], top: ["sign"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#FF8A3D"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M30 15 A6 6 0 1 0 42 15 A6 6 0 1 0 30 15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M30 15 A6 6 0 1 0 42 15 A6 6 0 1 0 30 15 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34.5 2.8 A1.5 1.5 0 0 1 37.5 2.8 L37.5 4.4 A1.5 1.5 0 0 1 34.5 4.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.5 2.8 A1.5 1.5 0 0 1 37.5 2.8 L37.5 4.4 A1.5 1.5 0 0 1 34.5 4.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M46 16.5 A1.5 1.5 0 0 1 46 13.5 L46.4 13.5 A1.5 1.5 0 0 1 46.4 16.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M46 16.5 A1.5 1.5 0 0 1 46 13.5 L46.4 13.5 A1.5 1.5 0 0 1 46.4 16.5 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34.5 25.6 A1.5 1.5 0 0 1 37.5 25.6 L37.5 27 A1.5 1.5 0 0 1 34.5 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.5 25.6 A1.5 1.5 0 0 1 37.5 25.6 L37.5 27 A1.5 1.5 0 0 1 34.5 27 Z" fill="#FFBE2E"/>
    <path class="sh" d="M44.66 8.46 A1.5 1.5 0 0 1 42.54 6.34 L43.54 5.34 A1.5 1.5 0 0 1 45.66 7.46 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M44.66 8.46 A1.5 1.5 0 0 1 42.54 6.34 L43.54 5.34 A1.5 1.5 0 0 1 45.66 7.46 Z" fill="#FFBE2E"/>
    <path class="sh" d="M42.54 23.66 A1.5 1.5 0 0 1 44.66 21.54 L45.66 22.54 A1.5 1.5 0 0 1 43.54 24.66 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M42.54 23.66 A1.5 1.5 0 0 1 44.66 21.54 L45.66 22.54 A1.5 1.5 0 0 1 43.54 24.66 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M30 15 A6 6 0 1 0 42 15 A6 6 0 1 0 30 15 Z"/>
    <path d="M30 15 A6 6 0 1 0 42 15 A6 6 0 1 0 30 15 Z"/>
    <path class="gap" d="M34.5 2.8 A1.5 1.5 0 0 1 37.5 2.8 L37.5 4.4 A1.5 1.5 0 0 1 34.5 4.4 Z"/>
    <path d="M34.5 2.8 A1.5 1.5 0 0 1 37.5 2.8 L37.5 4.4 A1.5 1.5 0 0 1 34.5 4.4 Z"/>
    <path class="gap" d="M46 16.5 A1.5 1.5 0 0 1 46 13.5 L46.4 13.5 A1.5 1.5 0 0 1 46.4 16.5 Z"/>
    <path d="M46 16.5 A1.5 1.5 0 0 1 46 13.5 L46.4 13.5 A1.5 1.5 0 0 1 46.4 16.5 Z"/>
    <path class="gap" d="M34.5 25.6 A1.5 1.5 0 0 1 37.5 25.6 L37.5 27 A1.5 1.5 0 0 1 34.5 27 Z"/>
    <path d="M34.5 25.6 A1.5 1.5 0 0 1 37.5 25.6 L37.5 27 A1.5 1.5 0 0 1 34.5 27 Z"/>
    <path class="gap" d="M44.66 8.46 A1.5 1.5 0 0 1 42.54 6.34 L43.54 5.34 A1.5 1.5 0 0 1 45.66 7.46 Z"/>
    <path d="M44.66 8.46 A1.5 1.5 0 0 1 42.54 6.34 L43.54 5.34 A1.5 1.5 0 0 1 45.66 7.46 Z"/>
    <path class="gap" d="M42.54 23.66 A1.5 1.5 0 0 1 44.66 21.54 L45.66 22.54 A1.5 1.5 0 0 1 43.54 24.66 Z"/>
    <path d="M42.54 23.66 A1.5 1.5 0 0 1 44.66 21.54 L45.66 22.54 A1.5 1.5 0 0 1 43.54 24.66 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M30 15 A6 6 0 1 0 42 15 A6 6 0 1 0 30 15 Z"/>
    <path class="s ac" d="M34.5 2.8 A1.5 1.5 0 0 1 37.5 2.8 L37.5 4.4 A1.5 1.5 0 0 1 34.5 4.4 Z"/>
    <path class="s ac" d="M46 16.5 A1.5 1.5 0 0 1 46 13.5 L46.4 13.5 A1.5 1.5 0 0 1 46.4 16.5 Z"/>
    <path class="s ac" d="M34.5 25.6 A1.5 1.5 0 0 1 37.5 25.6 L37.5 27 A1.5 1.5 0 0 1 34.5 27 Z"/>
    <path class="s ac" d="M44.66 8.46 A1.5 1.5 0 0 1 42.54 6.34 L43.54 5.34 A1.5 1.5 0 0 1 45.66 7.46 Z"/>
    <path class="s ac" d="M42.54 23.66 A1.5 1.5 0 0 1 44.66 21.54 L45.66 22.54 A1.5 1.5 0 0 1 43.54 24.66 Z"/>
    </g>`,
  pen: { 0: [9.8, 7.4], 3: "M36 2.8 L36 4.4", 4: "M46 15 L46.4 15", 5: "M36 25.6 L36 27", 6: "M43.6 7.4 L44.6 6.4", 7: "M43.6 22.6 L44.6 23.6" },
  parts: { door: null, sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, sfx: "glow" },
  ],
};
