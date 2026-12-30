// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tanker-truck", label: "Tanker truck", group: "Vehicles", story: "Sloshes along", color: "#4A90FF", accent: "#7C8DB5",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["tank", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tank">
    <path class="sh" d="M11.6 12 H20.6 A8 8 0 0 1 28.6 20 V22 A8 8 0 0 1 20.6 30 H11.6 A8 8 0 0 1 3.6 22 V20 A8 8 0 0 1 11.6 12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11.6 12 H20.6 A8 8 0 0 1 28.6 20 V22 A8 8 0 0 1 20.6 30 H11.6 A8 8 0 0 1 3.6 22 V20 A8 8 0 0 1 11.6 12 Z" fill="#7C8DB5"/>
    <path d="M12 13.4 L12 28.6 M20.4 13.4 L20.4 28.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 V32 H31 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 V32 H31 Z" fill="#4A90FF"/>
    <path d="M34 17 H37 L40.4 24 H34 Z" fill="#d7e7ff"/>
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
    <g data-part="tank">
    <path class="gap" d="M11.6 12 H20.6 A8 8 0 0 1 28.6 20 V22 A8 8 0 0 1 20.6 30 H11.6 A8 8 0 0 1 3.6 22 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path d="M11.6 12 H20.6 A8 8 0 0 1 28.6 20 V22 A8 8 0 0 1 20.6 30 H11.6 A8 8 0 0 1 3.6 22 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path class="ko" d="M11.9 13.4 Q10.6 13.4 10.6 14.7 L10.6 27.3 Q10.6 28.6 11.9 28.6 L12.1 28.6 Q13.4 28.6 13.4 27.3 L13.4 14.7 Q13.4 13.4 12.1 13.4 Z"/>
    <path class="ko" d="M20.3 13.4 Q19 13.4 19 14.7 L19 27.3 Q19 28.6 20.3 28.6 L20.5 28.6 Q21.8 28.6 21.8 27.3 L21.8 14.7 Q21.8 13.4 20.5 13.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 V32 H31 Z"/>
    <path d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 V32 H31 Z"/>
    <path class="ko" d="M34 17 H37 L40.4 24 H34 Z"/>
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
    <g data-part="tank">
    <path class="s ac" d="M11.6 12 H20.6 A8 8 0 0 1 28.6 20 V22 A8 8 0 0 1 20.6 30 H11.6 A8 8 0 0 1 3.6 22 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path d="M12 13.4 L12 28.6 M20.4 13.4 L20.4 28.6"/>
    </g>
    <g data-part="body">
    <path class="s" d="M31 13 H37 A4 4 0 0 1 40.6 15.4 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 V32 H31 Z"/>
    <path class="s lt" d="M34 17 H37 L40.4 24 H34 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="s ac" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="dot" cx="12.6" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35.4" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [58.4, 6.2], 2: [9.8, 7.4] },
  parts: { tank: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "water" },
    { verb: "slide", part: "wheels", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "tank", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
