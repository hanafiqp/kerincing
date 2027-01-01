// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "room-out-of-order", label: "Room out of order", group: "Hotel desk", story: "The tap is on holiday", color: "#FF5263", accent: "#FFBE2E",
  body: "wood", size: 2,
  glass: { front: ["sign"], back: ["door"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#FF5263"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z" fill="#FFBE2E"/>
    <path d="M34.6 26.8 L34.6 33.6" fill="none" stroke="#26315C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34.6" cy="38.6" r="1.9" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path class="ko" d="M34.46 26.8 Q32.66 26.8 32.66 28.6 L32.66 31.8 Q32.66 33.6 34.46 33.6 L34.74 33.6 Q36.54 33.6 36.54 31.8 L36.54 28.6 Q36.54 26.8 34.74 26.8 Z"/>
    <circle class="ko" cx="34.6" cy="38.6" r="1.9"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path d="M34.6 26.8 L34.6 33.6"/>
    <circle class="dot" cx="34.6" cy="38.6" r="1.61"/>
    </g>`,
  pen: { 0: [26, 7.4], 2: [38, 6.2] },
  parts: { door: null, sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, sfx: "alert" },
  ],
};
