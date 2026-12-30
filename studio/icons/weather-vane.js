// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "weather-vane", label: "Weather vane", group: "Weather", story: "Turns into the wind", color: "#5D6BD8", accent: "#8C99AA",
  body: "metal", size: 1.5,
  glass: { front: ["arrow"], back: ["post"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="post">
    <path class="sh" d="M21 16 A3 3 0 0 1 27 16 L27 40 A3 3 0 0 1 21 40 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M21 16 A3 3 0 0 1 27 16 L27 40 A3 3 0 0 1 21 40 Z" fill="#8C99AA"/>
    <path class="sh" d="M17 37 H31 A3 3 0 0 1 34 40 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40 A3 3 0 0 1 17 37 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M17 37 H31 A3 3 0 0 1 34 40 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40 A3 3 0 0 1 17 37 Z" fill="#8C99AA"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M4 9 L12 13 H31 V7.4 L45 15.6 L31 23.8 V18.4 H12 L4 22.4 L6.8 15.7 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M4 9 L12 13 H31 V7.4 L45 15.6 L31 23.8 V18.4 H12 L4 22.4 L6.8 15.7 Z" fill="#5D6BD8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="post">
    <path class="gap" d="M21 16 A3 3 0 0 1 27 16 L27 40 A3 3 0 0 1 21 40 Z"/>
    <path d="M21 16 A3 3 0 0 1 27 16 L27 40 A3 3 0 0 1 21 40 Z"/>
    <path class="gap" d="M17 37 H31 A3 3 0 0 1 34 40 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40 A3 3 0 0 1 17 37 Z"/>
    <path d="M17 37 H31 A3 3 0 0 1 34 40 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40 A3 3 0 0 1 17 37 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M4 9 L12 13 H31 V7.4 L45 15.6 L31 23.8 V18.4 H12 L4 22.4 L6.8 15.7 Z"/>
    <path d="M4 9 L12 13 H31 V7.4 L45 15.6 L31 23.8 V18.4 H12 L4 22.4 L6.8 15.7 Z"/>
    </g>`,
  line: `
    <g data-part="post">
    <path class="s ac" d="M21 16 A3 3 0 0 1 27 16 L27 40 A3 3 0 0 1 21 40 Z"/>
    <path class="s ac" d="M17 37 H31 A3 3 0 0 1 34 40 V41.6 A3 3 0 0 1 31 44.6 H17 A3 3 0 0 1 14 41.6 V40 A3 3 0 0 1 17 37 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M4 9 L12 13 H31 V7.4 L45 15.6 L31 23.8 V18.4 H12 L4 22.4 L6.8 15.7 Z"/>
    </g>`,
  pen: { 0: "M24 14.5 L24 41.5", 2: [38.6, 7.4] },
  parts: { post: null, arrow: null },
  motion: [
    { verb: "ring", part: "arrow", pivot: [24, 16], amp: 13, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
