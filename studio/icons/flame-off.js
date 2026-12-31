// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flame-off", label: "Flame off", group: "Everyday actions", story: "Flame licks, line strikes it out", color: "#FF8A3D", accent: "#FF5263", accent2: "#FFBE2E",
  body: "glass", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="out">
    <path class="sh" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="in">
    <path class="sh" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#FFBE2E"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="out">
    <path class="gap" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="gap" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="out">
    <path class="s" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="s a2" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [11, 7.4], 2: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, out: "base", in: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "fire", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
