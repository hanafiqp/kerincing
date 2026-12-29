// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "steering-wheel", label: "Steering wheel", group: "Car parts", story: "Turns the corner", color: "#4B5BD6", accent: "#FF8A3D",
  body: "leather", size: 0.8,
  glass: { front: ["rim"], back: ["spokes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="rim">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="spokes">
    <path class="sh" d="M10 19.4 C18 16.4 30 16.4 38 19.4 L37.4 25 C31 25 28 29 27.4 38 H20.6 C20 29 17 25 10.6 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10 19.4 C18 16.4 30 16.4 38 19.4 L37.4 25 C31 25 28 29 27.4 38 H20.6 C20 29 17 25 10.6 25 Z" fill="#FF8A3D"/>
    <circle cx="24" cy="23" r="2.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="rim">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    </g>
    <g data-part="spokes">
    <path class="gap" d="M10 19.4 C18 16.4 30 16.4 38 19.4 L37.4 25 C31 25 28 29 27.4 38 H20.6 C20 29 17 25 10.6 25 Z"/>
    <path d="M10 19.4 C18 16.4 30 16.4 38 19.4 L37.4 25 C31 25 28 29 27.4 38 H20.6 C20 29 17 25 10.6 25 Z"/>
    <circle class="ko" cx="24" cy="23" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="rim">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    </g>
    <g data-part="spokes">
    <path class="s ac" d="M10 19.4 C18 16.4 30 16.4 38 19.4 L37.4 25 C31 25 28 29 27.4 38 H20.6 C20 29 17 25 10.6 25 Z"/>
    <circle class="dot" cx="24" cy="23" r="2.21"/>
    </g>
    </g>`,
  parts: { all: null, rim: "all", spokes: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 26, cycles: 1, tone: "none", sfx: "squeak" },
  ],
};
