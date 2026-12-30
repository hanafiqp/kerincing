// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "firewall-flame", label: "Firewall flame", group: "Infrastructure", story: "Keeps the fire out", color: "#FF5263", accent: "#FF8A3D",
  body: "stone", size: 3,
  glass: { front: ["wall"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wall">
    <path class="sh" d="M6.6 20 H41.4 A3 3 0 0 1 44.4 23 V41 A3 3 0 0 1 41.4 44 H6.6 A3 3 0 0 1 3.6 41 V23 A3 3 0 0 1 6.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6.6 20 H41.4 A3 3 0 0 1 44.4 23 V41 A3 3 0 0 1 41.4 44 H6.6 A3 3 0 0 1 3.6 41 V23 A3 3 0 0 1 6.6 20 Z" fill="#FF5263"/>
    <path d="M5 32 L43 32 M17 21.4 L17 31 M31 21.4 L31 31 M24 33 L24 42.6 M10.6 33 L10.6 42.6 M37.4 33 L37.4 42.6" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="flame">
    <path class="sh" d="M25 2.6 C27 9 34 11 34 19 H14 C14 13 17 11 19 8 C20 11 21 12 22.6 12 C24.6 9 23 6 25 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25 2.6 C27 9 34 11 34 19 H14 C14 13 17 11 19 8 C20 11 21 12 22.6 12 C24.6 9 23 6 25 2.6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wall">
    <path class="gap" d="M6.6 20 H41.4 A3 3 0 0 1 44.4 23 V41 A3 3 0 0 1 41.4 44 H6.6 A3 3 0 0 1 3.6 41 V23 A3 3 0 0 1 6.6 20 Z"/>
    <path d="M6.6 20 H41.4 A3 3 0 0 1 44.4 23 V41 A3 3 0 0 1 41.4 44 H6.6 A3 3 0 0 1 3.6 41 V23 A3 3 0 0 1 6.6 20 Z"/>
    <path class="ko" d="M5 32.1 Q5 33.4 6.3 33.4 L41.7 33.4 Q43 33.4 43 32.1 L43 31.9 Q43 30.6 41.7 30.6 L6.3 30.6 Q5 30.6 5 31.9 Z"/>
    <path class="ko" d="M16.9 21.4 Q15.6 21.4 15.6 22.7 L15.6 29.7 Q15.6 31 16.9 31 L17.1 31 Q18.4 31 18.4 29.7 L18.4 22.7 Q18.4 21.4 17.1 21.4 Z"/>
    <path class="ko" d="M30.9 21.4 Q29.6 21.4 29.6 22.7 L29.6 29.7 Q29.6 31 30.9 31 L31.1 31 Q32.4 31 32.4 29.7 L32.4 22.7 Q32.4 21.4 31.1 21.4 Z"/>
    <path class="ko" d="M23.9 33 Q22.6 33 22.6 34.3 L22.6 41.3 Q22.6 42.6 23.9 42.6 L24.1 42.6 Q25.4 42.6 25.4 41.3 L25.4 34.3 Q25.4 33 24.1 33 Z"/>
    <path class="ko" d="M10.5 33 Q9.2 33 9.2 34.3 L9.2 41.3 Q9.2 42.6 10.5 42.6 L10.7 42.6 Q12 42.6 12 41.3 L12 34.3 Q12 33 10.7 33 Z"/>
    <path class="ko" d="M37.3 33 Q36 33 36 34.3 L36 41.3 Q36 42.6 37.3 42.6 L37.5 42.6 Q38.8 42.6 38.8 41.3 L38.8 34.3 Q38.8 33 37.5 33 Z"/>
    </g>
    <g data-part="flame">
    <path class="gap" d="M25 2.6 C27 9 34 11 34 19 H14 C14 13 17 11 19 8 C20 11 21 12 22.6 12 C24.6 9 23 6 25 2.6 Z"/>
    <path d="M25 2.6 C27 9 34 11 34 19 H14 C14 13 17 11 19 8 C20 11 21 12 22.6 12 C24.6 9 23 6 25 2.6 Z"/>
    </g>`,
  line: `
    <g data-part="wall">
    <path class="s" d="M6.6 20 H41.4 A3 3 0 0 1 44.4 23 V41 A3 3 0 0 1 41.4 44 H6.6 A3 3 0 0 1 3.6 41 V23 A3 3 0 0 1 6.6 20 Z"/>
    <path d="M5 32 L43 32 M17 21.4 L17 31 M31 21.4 L31 31 M24 33 L24 42.6 M10.6 33 L10.6 42.6 M37.4 33 L37.4 42.6"/>
    </g>
    <g data-part="flame">
    <path class="s ac" d="M25 2.6 C27 9 34 11 34 19 H14 C14 13 17 11 19 8 C20 11 21 12 22.6 12 C24.6 9 23 6 25 2.6 Z"/>
    </g>`,
  pen: { 0: [36.8, 7.4] },
  parts: { wall: null, flame: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.14, sfx: "fire", beats: 2 },
  ],
};
