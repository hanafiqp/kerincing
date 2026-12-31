// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "border-vertical", label: "Border vertical", group: "Borders & spacing", story: "The vertical line is drawn", color: "#FFB52E", accent: "#B4C0DC",
  body: "ui", size: 0.6,
  glass: { front: ["line"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="line">
    <path class="sh" d="M23.6 4 H24.4 A2.6 2.6 0 0 1 27 6.6 V41.4 A2.6 2.6 0 0 1 24.4 44 H23.6 A2.6 2.6 0 0 1 21 41.4 V6.6 A2.6 2.6 0 0 1 23.6 4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M23.6 4 H24.4 A2.6 2.6 0 0 1 27 6.6 V41.4 A2.6 2.6 0 0 1 24.4 44 H23.6 A2.6 2.6 0 0 1 21 41.4 V6.6 A2.6 2.6 0 0 1 23.6 4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="gap" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="gap" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path class="gap" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path class="gap" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="gap" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="gap" d="M23.6 4 H24.4 A2.6 2.6 0 0 1 27 6.6 V41.4 A2.6 2.6 0 0 1 24.4 44 H23.6 A2.6 2.6 0 0 1 21 41.4 V6.6 A2.6 2.6 0 0 1 23.6 4 Z"/>
    <path d="M23.6 4 H24.4 A2.6 2.6 0 0 1 27 6.6 V41.4 A2.6 2.6 0 0 1 24.4 44 H23.6 A2.6 2.6 0 0 1 21 41.4 V6.6 A2.6 2.6 0 0 1 23.6 4 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="s ac" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="s ac" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path class="s ac" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path class="s ac" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="s ac" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="s" d="M23.6 4 H24.4 A2.6 2.6 0 0 1 27 6.6 V41.4 A2.6 2.6 0 0 1 24.4 44 H23.6 A2.6 2.6 0 0 1 21 41.4 V6.6 A2.6 2.6 0 0 1 23.6 4 Z"/>
    </g>`,
  pen: { 0: "M6.5 7 L7.5 7", 1: "M40.5 7 L41.5 7", 2: "M6.5 24 L7.5 24", 3: "M40.5 24 L41.5 24", 4: "M6.5 41 L7.5 41", 5: "M40.5 41 L41.5 41", 6: "M24 5.3 L24 42.7" },
  parts: { dots: null, line: null },
  motion: [
    { verb: "slide", part: "line", by: [0, 2], hold: 90, sfx: "swipe" },
  ],
};
