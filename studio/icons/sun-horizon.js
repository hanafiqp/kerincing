// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sun-horizon", label: "Sun horizon", group: "Weather", story: "Heat shimmers over the ground", color: "#FFBE1F", accent: "#FF6B5E",
  body: "water", size: 1.3,
  glass: { front: ["sun"], back: ["ground"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M12 30.6 A12 12 0 0 1 36 30.6 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M12 30.6 A12 12 0 0 1 36 30.6 Z" fill="#FFBE1F"/>
    <path class="sh" d="M8.5 22.3 A2.5 2.5 0 0 1 6.79 27 L3.41 25.77 A2.5 2.5 0 0 1 5.12 21.07 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M8.5 22.3 A2.5 2.5 0 0 1 6.79 27 L3.41 25.77 A2.5 2.5 0 0 1 5.12 21.07 Z" fill="#FFBE1F"/>
    <path class="sh" d="M16.07 14.91 A2.5 2.5 0 0 1 11.97 17.78 L9.91 14.83 A2.5 2.5 0 0 1 14 11.96 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M16.07 14.91 A2.5 2.5 0 0 1 11.97 17.78 L9.91 14.83 A2.5 2.5 0 0 1 14 11.96 Z" fill="#FFBE1F"/>
    <path class="sh" d="M26.5 13.2 A2.5 2.5 0 0 1 21.5 13.2 L21.5 9.6 A2.5 2.5 0 0 1 26.5 9.6 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M26.5 13.2 A2.5 2.5 0 0 1 21.5 13.2 L21.5 9.6 A2.5 2.5 0 0 1 26.5 9.6 Z" fill="#FFBE1F"/>
    <path class="sh" d="M36.03 17.78 A2.5 2.5 0 0 1 31.93 14.91 L34 11.96 A2.5 2.5 0 0 1 38.09 14.83 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M36.03 17.78 A2.5 2.5 0 0 1 31.93 14.91 L34 11.96 A2.5 2.5 0 0 1 38.09 14.83 Z" fill="#FFBE1F"/>
    <path class="sh" d="M41.21 27 A2.5 2.5 0 0 1 39.5 22.3 L42.88 21.07 A2.5 2.5 0 0 1 44.59 25.77 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M41.21 27 A2.5 2.5 0 0 1 39.5 22.3 L42.88 21.07 A2.5 2.5 0 0 1 44.59 25.77 Z" fill="#FFBE1F"/>
    </g>
    <g data-part="ground">
    <path class="sh" d="M6.6 34.6 H41.4 A3.6 3.6 0 0 1 45 38.2 V39.6 A3.6 3.6 0 0 1 41.4 43.2 H6.6 A3.6 3.6 0 0 1 3 39.6 V38.2 A3.6 3.6 0 0 1 6.6 34.6 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M6.6 34.6 H41.4 A3.6 3.6 0 0 1 45 38.2 V39.6 A3.6 3.6 0 0 1 41.4 43.2 H6.6 A3.6 3.6 0 0 1 3 39.6 V38.2 A3.6 3.6 0 0 1 6.6 34.6 Z" fill="#FF6B5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M12 30.6 A12 12 0 0 1 36 30.6 Z"/>
    <path d="M12 30.6 A12 12 0 0 1 36 30.6 Z"/>
    <path class="gap" d="M8.5 22.3 A2.5 2.5 0 0 1 6.79 27 L3.41 25.77 A2.5 2.5 0 0 1 5.12 21.07 Z"/>
    <path d="M8.5 22.3 A2.5 2.5 0 0 1 6.79 27 L3.41 25.77 A2.5 2.5 0 0 1 5.12 21.07 Z"/>
    <path class="gap" d="M16.07 14.91 A2.5 2.5 0 0 1 11.97 17.78 L9.91 14.83 A2.5 2.5 0 0 1 14 11.96 Z"/>
    <path d="M16.07 14.91 A2.5 2.5 0 0 1 11.97 17.78 L9.91 14.83 A2.5 2.5 0 0 1 14 11.96 Z"/>
    <path class="gap" d="M26.5 13.2 A2.5 2.5 0 0 1 21.5 13.2 L21.5 9.6 A2.5 2.5 0 0 1 26.5 9.6 Z"/>
    <path d="M26.5 13.2 A2.5 2.5 0 0 1 21.5 13.2 L21.5 9.6 A2.5 2.5 0 0 1 26.5 9.6 Z"/>
    <path class="gap" d="M36.03 17.78 A2.5 2.5 0 0 1 31.93 14.91 L34 11.96 A2.5 2.5 0 0 1 38.09 14.83 Z"/>
    <path d="M36.03 17.78 A2.5 2.5 0 0 1 31.93 14.91 L34 11.96 A2.5 2.5 0 0 1 38.09 14.83 Z"/>
    <path class="gap" d="M41.21 27 A2.5 2.5 0 0 1 39.5 22.3 L42.88 21.07 A2.5 2.5 0 0 1 44.59 25.77 Z"/>
    <path d="M41.21 27 A2.5 2.5 0 0 1 39.5 22.3 L42.88 21.07 A2.5 2.5 0 0 1 44.59 25.77 Z"/>
    </g>
    <g data-part="ground">
    <path class="gap" d="M6.6 34.6 H41.4 A3.6 3.6 0 0 1 45 38.2 V39.6 A3.6 3.6 0 0 1 41.4 43.2 H6.6 A3.6 3.6 0 0 1 3 39.6 V38.2 A3.6 3.6 0 0 1 6.6 34.6 Z"/>
    <path d="M6.6 34.6 H41.4 A3.6 3.6 0 0 1 45 38.2 V39.6 A3.6 3.6 0 0 1 41.4 43.2 H6.6 A3.6 3.6 0 0 1 3 39.6 V38.2 A3.6 3.6 0 0 1 6.6 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s" d="M12 30.6 A12 12 0 0 1 36 30.6 Z"/>
    <path class="s" d="M8.5 22.3 A2.5 2.5 0 0 1 6.79 27 L3.41 25.77 A2.5 2.5 0 0 1 5.12 21.07 Z"/>
    <path class="s" d="M16.07 14.91 A2.5 2.5 0 0 1 11.97 17.78 L9.91 14.83 A2.5 2.5 0 0 1 14 11.96 Z"/>
    <path class="s" d="M26.5 13.2 A2.5 2.5 0 0 1 21.5 13.2 L21.5 9.6 A2.5 2.5 0 0 1 26.5 9.6 Z"/>
    <path class="s" d="M36.03 17.78 A2.5 2.5 0 0 1 31.93 14.91 L34 11.96 A2.5 2.5 0 0 1 38.09 14.83 Z"/>
    <path class="s" d="M41.21 27 A2.5 2.5 0 0 1 39.5 22.3 L42.88 21.07 A2.5 2.5 0 0 1 44.59 25.77 Z"/>
    </g>
    <g data-part="ground">
    <path class="s ac" d="M6.6 34.6 H41.4 A3.6 3.6 0 0 1 45 38.2 V39.6 A3.6 3.6 0 0 1 41.4 43.2 H6.6 A3.6 3.6 0 0 1 3 39.6 V38.2 A3.6 3.6 0 0 1 6.6 34.6 Z"/>
    </g>`,
  pen: { 0: [24.8, 6.2], 1: "M8.59 24.99 L3.33 23.08", 2: "M14.59 17.17 L11.38 12.58", 3: "M24 14.2 L24 8.6", 4: "M33.41 17.17 L36.62 12.58", 5: "M39.41 24.99 L44.67 23.08", 6: [26, 6.8] },
  parts: { sun: null, ground: null },
  motion: [
    { verb: "pop", part: "sun", scale: 1.06, sfx: "sizzle", beats: 2, gap: 240, origin: "50% 100%" },
  ],
};
