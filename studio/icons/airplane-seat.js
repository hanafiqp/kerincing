// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "airplane-seat", label: "Airplane seat", group: "Trips", story: "Leans back", color: "#4A90FF", accent: "#7C8DB5",
  body: "cloth", size: 2.4,
  glass: { front: ["seat"], back: ["arm"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arm">
    <path class="sh" d="M20.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V30 A2.6 2.6 0 0 1 37.4 32.6 H20.6 A2.6 2.6 0 0 1 18 30 V29.6 A2.6 2.6 0 0 1 20.6 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V30 A2.6 2.6 0 0 1 37.4 32.6 H20.6 A2.6 2.6 0 0 1 18 30 V29.6 A2.6 2.6 0 0 1 20.6 27 Z" fill="#7C8DB5"/>
    <path class="sh" d="M24 40 H34 A2 2 0 0 1 36 42 V42.6 A2 2 0 0 1 34 44.6 H24 A2 2 0 0 1 22 42.6 V42 A2 2 0 0 1 24 40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24 40 H34 A2 2 0 0 1 36 42 V42.6 A2 2 0 0 1 34 44.6 H24 A2 2 0 0 1 22 42.6 V42 A2 2 0 0 1 24 40 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="seat">
    <path class="sh" d="M10 5 A5 5 0 0 1 19.6 4 L25 26 H36 A5 5 0 0 1 41 31 V35 A3 3 0 0 1 38 38 H22 A6 6 0 0 1 16 33.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 5 A5 5 0 0 1 19.6 4 L25 26 H36 A5 5 0 0 1 41 31 V35 A3 3 0 0 1 38 38 H22 A6 6 0 0 1 16 33.6 Z" fill="#4A90FF"/>
    <path d="M12.6 8 L16.6 7 L18.4 14 L14.2 15 Z" fill="#d7e7ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arm">
    <path class="gap" d="M20.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V30 A2.6 2.6 0 0 1 37.4 32.6 H20.6 A2.6 2.6 0 0 1 18 30 V29.6 A2.6 2.6 0 0 1 20.6 27 Z"/>
    <path d="M20.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V30 A2.6 2.6 0 0 1 37.4 32.6 H20.6 A2.6 2.6 0 0 1 18 30 V29.6 A2.6 2.6 0 0 1 20.6 27 Z"/>
    <path class="gap" d="M24 40 H34 A2 2 0 0 1 36 42 V42.6 A2 2 0 0 1 34 44.6 H24 A2 2 0 0 1 22 42.6 V42 A2 2 0 0 1 24 40 Z"/>
    <path d="M24 40 H34 A2 2 0 0 1 36 42 V42.6 A2 2 0 0 1 34 44.6 H24 A2 2 0 0 1 22 42.6 V42 A2 2 0 0 1 24 40 Z"/>
    </g>
    <g data-part="seat">
    <path class="gap" d="M10 5 A5 5 0 0 1 19.6 4 L25 26 H36 A5 5 0 0 1 41 31 V35 A3 3 0 0 1 38 38 H22 A6 6 0 0 1 16 33.6 Z"/>
    <path d="M10 5 A5 5 0 0 1 19.6 4 L25 26 H36 A5 5 0 0 1 41 31 V35 A3 3 0 0 1 38 38 H22 A6 6 0 0 1 16 33.6 Z"/>
    <path class="ko" d="M12.6 8 L16.6 7 L18.4 14 L14.2 15 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arm">
    <path class="s ac" d="M20.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V30 A2.6 2.6 0 0 1 37.4 32.6 H20.6 A2.6 2.6 0 0 1 18 30 V29.6 A2.6 2.6 0 0 1 20.6 27 Z"/>
    <path class="s ac" d="M24 40 H34 A2 2 0 0 1 36 42 V42.6 A2 2 0 0 1 34 44.6 H24 A2 2 0 0 1 22 42.6 V42 A2 2 0 0 1 24 40 Z"/>
    </g>
    <g data-part="seat">
    <path class="s" d="M10 5 A5 5 0 0 1 19.6 4 L25 26 H36 A5 5 0 0 1 41 31 V35 A3 3 0 0 1 38 38 H22 A6 6 0 0 1 16 33.6 Z"/>
    <path class="s lt" d="M12.6 8 L16.6 7 L18.4 14 L14.2 15 Z"/>
    </g>
    </g>`,
  pen: { 0: "M38.7 29.8 L19.3 29.8", 1: "M23.3 42.3 L34.7 42.3", 2: [38, 7.4], 3: "M14.9 8.75 L16 13.25" },
  parts: { all: null, arm: "all", seat: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [20, 40], amp: 6, cycles: 2, tone: "none", sfx: "motor" },
  ],
};
