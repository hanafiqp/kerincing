// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hindu-temple", label: "Hindu temple", group: "Buildings", story: "Bells ring at the steps", color: "#FF8A3D", accent: "#FF5263",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M6 36 H42 A2 2 0 0 1 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V38 A2 2 0 0 1 6 36 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 36 H42 A2 2 0 0 1 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V38 A2 2 0 0 1 6 36 Z" fill="#FF8A3D"/>
    <path class="sh" d="M10.6 28 H37.4 A1.6 1.6 0 0 1 39 29.6 V35.4 A1.6 1.6 0 0 1 37.4 37 H10.6 A1.6 1.6 0 0 1 9 35.4 V29.6 A1.6 1.6 0 0 1 10.6 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10.6 28 H37.4 A1.6 1.6 0 0 1 39 29.6 V35.4 A1.6 1.6 0 0 1 37.4 37 H10.6 A1.6 1.6 0 0 1 9 35.4 V29.6 A1.6 1.6 0 0 1 10.6 28 Z" fill="#FF8A3D"/>
    <path d="M20 43.6 V33.6 A4 4 0 0 1 28 33.6 V43.6 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M14 27 L16 20 H32 L34 27 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 27 L16 20 H32 L34 27 Z" fill="#FF5263"/>
    <path class="sh" d="M17.6 18.4 L19.6 11.4 H28.4 L30.4 18.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.6 18.4 L19.6 11.4 H28.4 L30.4 18.4 Z" fill="#FF5263"/>
    <path class="sh" d="M24 2.6 L28.4 10 H19.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 2.6 L28.4 10 H19.6 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M6 36 H42 A2 2 0 0 1 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V38 A2 2 0 0 1 6 36 Z"/>
    <path d="M6 36 H42 A2 2 0 0 1 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V38 A2 2 0 0 1 6 36 Z"/>
    <path class="gap" d="M10.6 28 H37.4 A1.6 1.6 0 0 1 39 29.6 V35.4 A1.6 1.6 0 0 1 37.4 37 H10.6 A1.6 1.6 0 0 1 9 35.4 V29.6 A1.6 1.6 0 0 1 10.6 28 Z"/>
    <path d="M10.6 28 H37.4 A1.6 1.6 0 0 1 39 29.6 V35.4 A1.6 1.6 0 0 1 37.4 37 H10.6 A1.6 1.6 0 0 1 9 35.4 V29.6 A1.6 1.6 0 0 1 10.6 28 Z"/>
    <path class="ko" d="M20 43.6 V33.6 A4 4 0 0 1 28 33.6 V43.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M14 27 L16 20 H32 L34 27 Z"/>
    <path d="M14 27 L16 20 H32 L34 27 Z"/>
    <path class="gap" d="M17.6 18.4 L19.6 11.4 H28.4 L30.4 18.4 Z"/>
    <path d="M17.6 18.4 L19.6 11.4 H28.4 L30.4 18.4 Z"/>
    <path class="gap" d="M24 2.6 L28.4 10 H19.6 Z"/>
    <path d="M24 2.6 L28.4 10 H19.6 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M6 36 H42 A2 2 0 0 1 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V38 A2 2 0 0 1 6 36 Z"/>
    <path class="s" d="M10.6 28 H37.4 A1.6 1.6 0 0 1 39 29.6 V35.4 A1.6 1.6 0 0 1 37.4 37 H10.6 A1.6 1.6 0 0 1 9 35.4 V29.6 A1.6 1.6 0 0 1 10.6 28 Z"/>
    <path class="s lt" d="M20 43.6 V33.6 A4 4 0 0 1 28 33.6 V43.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M14 27 L16 20 H32 L34 27 Z"/>
    <path class="s ac" d="M17.6 18.4 L19.6 11.4 H28.4 L30.4 18.4 Z"/>
    <path class="s ac" d="M24 2.6 L28.4 10 H19.6 Z"/>
    </g>`,
  pen: { 0: [47.6, 6.6] },
  parts: { body: null, top: null },
  motion: [
    { verb: "ring", part: "top", pivot: [24, 44], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "jingle" },
  ],
};
