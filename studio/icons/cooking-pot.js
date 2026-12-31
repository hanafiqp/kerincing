// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cooking-pot", label: "Cooking pot", group: "Kitchen things", story: "Lid dances", color: "#4A90FF", accent: "#FF8A3D",
  body: "metal", size: 1.4,
  glass: { front: ["pot"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M8 18 A16 10 0 0 1 40 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 18 A16 10 0 0 1 40 18 Z" fill="#FF8A3D"/>
    <path class="sh" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pot">
    <path class="sh" d="M8 20.4 H40 V37 A7 7 0 0 1 33 44 H15 A7 7 0 0 1 8 37 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 20.4 H40 V37 A7 7 0 0 1 33 44 H15 A7 7 0 0 1 8 37 Z" fill="#4A90FF"/>
    <path class="sh" d="M4.8 23 H7.8 A2 2 0 0 1 9.8 25 V27 A2 2 0 0 1 7.8 29 H4.8 A2 2 0 0 1 2.8 27 V25 A2 2 0 0 1 4.8 23 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4.8 23 H7.8 A2 2 0 0 1 9.8 25 V27 A2 2 0 0 1 7.8 29 H4.8 A2 2 0 0 1 2.8 27 V25 A2 2 0 0 1 4.8 23 Z" fill="#4A90FF"/>
    <path class="sh" d="M40.2 23 H43.2 A2 2 0 0 1 45.2 25 V27 A2 2 0 0 1 43.2 29 H40.2 A2 2 0 0 1 38.2 27 V25 A2 2 0 0 1 40.2 23 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M40.2 23 H43.2 A2 2 0 0 1 45.2 25 V27 A2 2 0 0 1 43.2 29 H40.2 A2 2 0 0 1 38.2 27 V25 A2 2 0 0 1 40.2 23 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M8 18 A16 10 0 0 1 40 18 Z"/>
    <path d="M8 18 A16 10 0 0 1 40 18 Z"/>
    <path class="gap" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    <path d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    </g>
    <g data-part="pot">
    <path class="gap" d="M8 20.4 H40 V37 A7 7 0 0 1 33 44 H15 A7 7 0 0 1 8 37 Z"/>
    <path d="M8 20.4 H40 V37 A7 7 0 0 1 33 44 H15 A7 7 0 0 1 8 37 Z"/>
    <path class="gap" d="M4.8 23 H7.8 A2 2 0 0 1 9.8 25 V27 A2 2 0 0 1 7.8 29 H4.8 A2 2 0 0 1 2.8 27 V25 A2 2 0 0 1 4.8 23 Z"/>
    <path d="M4.8 23 H7.8 A2 2 0 0 1 9.8 25 V27 A2 2 0 0 1 7.8 29 H4.8 A2 2 0 0 1 2.8 27 V25 A2 2 0 0 1 4.8 23 Z"/>
    <path class="gap" d="M40.2 23 H43.2 A2 2 0 0 1 45.2 25 V27 A2 2 0 0 1 43.2 29 H40.2 A2 2 0 0 1 38.2 27 V25 A2 2 0 0 1 40.2 23 Z"/>
    <path d="M40.2 23 H43.2 A2 2 0 0 1 45.2 25 V27 A2 2 0 0 1 43.2 29 H40.2 A2 2 0 0 1 38.2 27 V25 A2 2 0 0 1 40.2 23 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M8 18 A16 10 0 0 1 40 18 Z"/>
    <path class="s ac" d="M20.4 6.4 A3.6 3.6 0 1 0 27.6 6.4 A3.6 3.6 0 1 0 20.4 6.4 Z"/>
    </g>
    <g data-part="pot">
    <path class="s" d="M8 20.4 H40 V37 A7 7 0 0 1 33 44 H15 A7 7 0 0 1 8 37 Z"/>
    <path class="s" d="M4.8 23 H7.8 A2 2 0 0 1 9.8 25 V27 A2 2 0 0 1 7.8 29 H4.8 A2 2 0 0 1 2.8 27 V25 A2 2 0 0 1 4.8 23 Z"/>
    <path class="s" d="M40.2 23 H43.2 A2 2 0 0 1 45.2 25 V27 A2 2 0 0 1 43.2 29 H40.2 A2 2 0 0 1 38.2 27 V25 A2 2 0 0 1 40.2 23 Z"/>
    </g>`,
  pen: { 0: "M8.94 14.63 L16.47 13.81 Q24 13 31.53 13.81 L39.06 14.63", 2: [17, 7.3] },
  parts: { lid: null, pot: null },
  motion: [
    { verb: "ring", part: "lid", pivot: [24, 20], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "rattle" },
  ],
};
