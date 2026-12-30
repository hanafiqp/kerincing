// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cement-mixer", label: "Cement mixer", group: "Vehicles", story: "Drum keeps turning", color: "#FF8A3D", accent: "#16B8C4",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["drum", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="drum">
    <path class="sh" d="M4 11 L10 5 L27 13 A4 4 0 0 1 29.4 17 V26 A3.6 3.6 0 0 1 26 29.6 H15 C9 29.6 4 23 4 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M4 11 L10 5 L27 13 A4 4 0 0 1 29.4 17 V26 A3.6 3.6 0 0 1 26 29.6 H15 C9 29.6 4 23 4 11 Z" fill="#16B8C4"/>
    <path d="M13 8 L10.6 26 M21.4 12 L19.4 28" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M32 15 H38 A4 4 0 0 1 41.4 17.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31.6 H32 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32 15 H38 A4 4 0 0 1 41.4 17.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31.6 H32 Z" fill="#FF8A3D"/>
    <path d="M35 19 H38 L40.6 24.6 H35 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#7A88B8"/>
    <circle cx="12.6" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35.4" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="drum">
    <path class="gap" d="M4 11 L10 5 L27 13 A4 4 0 0 1 29.4 17 V26 A3.6 3.6 0 0 1 26 29.6 H15 C9 29.6 4 23 4 11 Z"/>
    <path d="M4 11 L10 5 L27 13 A4 4 0 0 1 29.4 17 V26 A3.6 3.6 0 0 1 26 29.6 H15 C9 29.6 4 23 4 11 Z"/>
    <path class="ko" d="M12.9 7.99 Q11.61 7.81 11.44 9.1 L9.38 24.53 Q9.21 25.81 10.5 25.99 L10.7 26.01 Q11.99 26.19 12.16 24.9 L14.22 9.47 Q14.39 8.19 13.1 8.01 Z"/>
    <path class="ko" d="M21.3 11.99 Q20.01 11.83 19.85 13.12 L18.17 26.54 Q18.01 27.83 19.3 27.99 L19.5 28.01 Q20.79 28.17 20.95 26.88 L22.63 13.46 Q22.79 12.17 21.5 12.01 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M32 15 H38 A4 4 0 0 1 41.4 17.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31.6 H32 Z"/>
    <path d="M32 15 H38 A4 4 0 0 1 41.4 17.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31.6 H32 Z"/>
    <path class="ko" d="M35 19 H38 L40.6 24.6 H35 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="gap" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="ko" cx="12.6" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35.4" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="drum">
    <path class="s ac" d="M4 11 L10 5 L27 13 A4 4 0 0 1 29.4 17 V26 A3.6 3.6 0 0 1 26 29.6 H15 C9 29.6 4 23 4 11 Z"/>
    <path d="M13 8 L10.6 26 M21.4 12 L19.4 28"/>
    </g>
    <g data-part="body">
    <path class="s" d="M32 15 H38 A4 4 0 0 1 41.4 17.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31.6 H32 Z"/>
    <path class="s lt" d="M35 19 H38 L40.6 24.6 H35 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="s ac" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="dot" cx="12.6" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35.4" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [73.4, 6.1], 2: [11.6, 7.4] },
  parts: { drum: null, body: null, wheels: null },
  motion: [
    { verb: "ring", part: "drum", pivot: [17, 20], amp: 8, cycles: 3, tone: "none", sfx: "shaker" },
    { verb: "slide", part: "body", by: [1, 0], hold: 50, sfx: "none" },
  ],
};
