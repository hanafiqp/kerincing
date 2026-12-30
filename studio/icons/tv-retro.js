// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tv-retro", label: "Tv retro", group: "Gadgets", story: "Snow on the screen", color: "#FF8A3D", accent: "#A3B1CC",
  body: "wood", size: 2,
  glass: { front: ["set"], back: ["horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="horns">
    <path class="sh" d="M25.44 11.62 A2 2 0 0 1 22.56 14.38 L13.56 4.98 A2 2 0 0 1 16.44 2.22 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M25.44 11.62 A2 2 0 0 1 22.56 14.38 L13.56 4.98 A2 2 0 0 1 16.44 2.22 Z" fill="#A3B1CC"/>
    <path class="sh" d="M25.44 14.38 A2 2 0 0 1 22.56 11.62 L31.56 2.22 A2 2 0 0 1 34.44 4.98 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M25.44 14.38 A2 2 0 0 1 22.56 11.62 L31.56 2.22 A2 2 0 0 1 34.44 4.98 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="set">
    <path class="sh" d="M8.6 12 H39.4 A5 5 0 0 1 44.4 17 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V17 A5 5 0 0 1 8.6 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.6 12 H39.4 A5 5 0 0 1 44.4 17 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V17 A5 5 0 0 1 8.6 12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M10.03 39.02 A2.2 2.2 0 0 1 13.97 40.98 L11.97 44.98 A2.2 2.2 0 0 1 8.03 43.02 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10.03 39.02 A2.2 2.2 0 0 1 13.97 40.98 L11.97 44.98 A2.2 2.2 0 0 1 8.03 43.02 Z" fill="#FF8A3D"/>
    <path class="sh" d="M34.03 40.98 A2.2 2.2 0 0 1 37.97 39.02 L39.97 43.02 A2.2 2.2 0 0 1 36.03 44.98 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34.03 40.98 A2.2 2.2 0 0 1 37.97 39.02 L39.97 43.02 A2.2 2.2 0 0 1 36.03 44.98 Z" fill="#FF8A3D"/>
    <path d="M12.6 17 H26.6 A4 4 0 0 1 30.6 21 V31 A4 4 0 0 1 26.6 35 H12.6 A4 4 0 0 1 8.6 31 V21 A4 4 0 0 1 12.6 17 Z" fill="#ffe5d4"/>
    <circle cx="37.4" cy="21" r="2.1" fill="#c16b3a"/>
    <circle cx="37.4" cy="29" r="2.1" fill="#c16b3a"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="horns">
    <path class="gap" d="M25.44 11.62 A2 2 0 0 1 22.56 14.38 L13.56 4.98 A2 2 0 0 1 16.44 2.22 Z"/>
    <path d="M25.44 11.62 A2 2 0 0 1 22.56 14.38 L13.56 4.98 A2 2 0 0 1 16.44 2.22 Z"/>
    <path class="gap" d="M25.44 14.38 A2 2 0 0 1 22.56 11.62 L31.56 2.22 A2 2 0 0 1 34.44 4.98 Z"/>
    <path d="M25.44 14.38 A2 2 0 0 1 22.56 11.62 L31.56 2.22 A2 2 0 0 1 34.44 4.98 Z"/>
    </g>
    <g data-part="set">
    <path class="gap" d="M8.6 12 H39.4 A5 5 0 0 1 44.4 17 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V17 A5 5 0 0 1 8.6 12 Z"/>
    <path d="M8.6 12 H39.4 A5 5 0 0 1 44.4 17 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V17 A5 5 0 0 1 8.6 12 Z"/>
    <path class="gap" d="M10.03 39.02 A2.2 2.2 0 0 1 13.97 40.98 L11.97 44.98 A2.2 2.2 0 0 1 8.03 43.02 Z"/>
    <path d="M10.03 39.02 A2.2 2.2 0 0 1 13.97 40.98 L11.97 44.98 A2.2 2.2 0 0 1 8.03 43.02 Z"/>
    <path class="gap" d="M34.03 40.98 A2.2 2.2 0 0 1 37.97 39.02 L39.97 43.02 A2.2 2.2 0 0 1 36.03 44.98 Z"/>
    <path d="M34.03 40.98 A2.2 2.2 0 0 1 37.97 39.02 L39.97 43.02 A2.2 2.2 0 0 1 36.03 44.98 Z"/>
    <path class="ko" d="M12.6 17 H26.6 A4 4 0 0 1 30.6 21 V31 A4 4 0 0 1 26.6 35 H12.6 A4 4 0 0 1 8.6 31 V21 A4 4 0 0 1 12.6 17 Z"/>
    <circle class="ko" cx="37.4" cy="21" r="2.1"/>
    <circle class="ko" cx="37.4" cy="29" r="2.1"/>
    </g>`,
  line: `
    <g data-part="horns">
    <path class="s ac" d="M25.44 11.62 A2 2 0 0 1 22.56 14.38 L13.56 4.98 A2 2 0 0 1 16.44 2.22 Z"/>
    <path class="s ac" d="M25.44 14.38 A2 2 0 0 1 22.56 11.62 L31.56 2.22 A2 2 0 0 1 34.44 4.98 Z"/>
    </g>
    <g data-part="set">
    <path class="s" d="M8.6 12 H39.4 A5 5 0 0 1 44.4 17 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V17 A5 5 0 0 1 8.6 12 Z"/>
    <path class="s" d="M10.03 39.02 A2.2 2.2 0 0 1 13.97 40.98 L11.97 44.98 A2.2 2.2 0 0 1 8.03 43.02 Z"/>
    <path class="s" d="M34.03 40.98 A2.2 2.2 0 0 1 37.97 39.02 L39.97 43.02 A2.2 2.2 0 0 1 36.03 44.98 Z"/>
    <path class="s lt" d="M12.6 17 H26.6 A4 4 0 0 1 30.6 21 V31 A4 4 0 0 1 26.6 35 H12.6 A4 4 0 0 1 8.6 31 V21 A4 4 0 0 1 12.6 17 Z"/>
    <circle class="dot" cx="37.4" cy="21" r="1.78"/>
    <circle class="dot" cx="37.4" cy="29" r="1.78"/>
    </g>`,
  pen: { 0: "M24.35 13.36 L14.65 3.24", 1: "M23.65 13.36 L33.35 3.24", 2: [40.4, 7.4], 3: "M12.31 39.37 L9.69 44.63", 4: "M35.69 39.37 L38.31 44.63" },
  parts: { horns: null, set: null },
  motion: [
    { verb: "ring", part: "set", pivot: [24, 44], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "sizzle" },
  ],
};
