// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "room-dirty", label: "Room dirty", group: "Hotel desk", story: "Not yet, give us an hour", color: "#B98A5E", accent: "#7C8DB5",
  body: "wood", size: 2,
  glass: { front: ["door"], back: [], top: ["sign"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#8d6b52" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#B98A5E"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M20 44.6 C18 37 23 33.6 27 35 C28 29 37 28.6 38 34 C43.6 33 47 39 45 44.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20 44.6 C18 37 23 33.6 27 35 C28 29 37 28.6 38 34 C43.6 33 47 39 45 44.6 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M20 44.6 C18 37 23 33.6 27 35 C28 29 37 28.6 38 34 C43.6 33 47 39 45 44.6 Z"/>
    <path d="M20 44.6 C18 37 23 33.6 27 35 C28 29 37 28.6 38 34 C43.6 33 47 39 45 44.6 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M20 44.6 C18 37 23 33.6 27 35 C28 29 37 28.6 38 34 C43.6 33 47 39 45 44.6 Z"/>
    </g>`,
  pen: { 0: [26.6, 7.4] },
  parts: { door: null, sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [33, 44], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "rattle" },
  ],
};
