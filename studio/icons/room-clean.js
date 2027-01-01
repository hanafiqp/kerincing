// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "room-clean", label: "Room clean", group: "Hotel desk", story: "You can go in now", color: "#2FC274", accent: "#FFBE2E",
  body: "wood", size: 2,
  glass: { front: ["door"], back: [], top: ["sign"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#2FC274"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M34 18.6 C35.824 26.58 37.42 28.176 45.4 30 C37.42 31.824 35.824 33.42 34 41.4 C32.176 33.42 30.58 31.824 22.6 30 C30.58 28.176 32.176 26.58 34 18.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 18.6 C35.824 26.58 37.42 28.176 45.4 30 C37.42 31.824 35.824 33.42 34 41.4 C32.176 33.42 30.58 31.824 22.6 30 C30.58 28.176 32.176 26.58 34 18.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M41 8 C41.8 11.5 42.5 12.2 46 13 C42.5 13.8 41.8 14.5 41 18 C40.2 14.5 39.5 13.8 36 13 C39.5 12.2 40.2 11.5 41 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M41 8 C41.8 11.5 42.5 12.2 46 13 C42.5 13.8 41.8 14.5 41 18 C40.2 14.5 39.5 13.8 36 13 C39.5 12.2 40.2 11.5 41 8 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M34 18.6 C35.824 26.58 37.42 28.176 45.4 30 C37.42 31.824 35.824 33.42 34 41.4 C32.176 33.42 30.58 31.824 22.6 30 C30.58 28.176 32.176 26.58 34 18.6 Z"/>
    <path d="M34 18.6 C35.824 26.58 37.42 28.176 45.4 30 C37.42 31.824 35.824 33.42 34 41.4 C32.176 33.42 30.58 31.824 22.6 30 C30.58 28.176 32.176 26.58 34 18.6 Z"/>
    <path class="gap" d="M41 8 C41.8 11.5 42.5 12.2 46 13 C42.5 13.8 41.8 14.5 41 18 C40.2 14.5 39.5 13.8 36 13 C39.5 12.2 40.2 11.5 41 8 Z"/>
    <path d="M41 8 C41.8 11.5 42.5 12.2 46 13 C42.5 13.8 41.8 14.5 41 18 C40.2 14.5 39.5 13.8 36 13 C39.5 12.2 40.2 11.5 41 8 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M34 18.6 C35.824 26.58 37.42 28.176 45.4 30 C37.42 31.824 35.824 33.42 34 41.4 C32.176 33.42 30.58 31.824 22.6 30 C30.58 28.176 32.176 26.58 34 18.6 Z"/>
    <path class="s ac" d="M41 8 C41.8 11.5 42.5 12.2 46 13 C42.5 13.8 41.8 14.5 41 18 C40.2 14.5 39.5 13.8 36 13 C39.5 12.2 40.2 11.5 41 8 Z"/>
    </g>`,
  pen: { 0: [24.2, 7.4], 2: [6.8, 6.2] },
  parts: { door: null, sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.16, sfx: "sparkle" },
  ],
};
