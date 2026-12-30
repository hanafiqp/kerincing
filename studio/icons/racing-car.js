// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "racing-car", label: "Racing car", group: "Vehicles", story: "Screams down the straight", color: "#FF5263", accent: "#7A88B8",
  body: "metal", size: 1.6,
  glass: { front: ["body"], back: ["wing", "driver", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wing">
    <path class="sh" d="M5.2 14 H6.6 A1.8 1.8 0 0 1 8.4 15.8 V27.2 A1.8 1.8 0 0 1 6.6 29 H5.2 A1.8 1.8 0 0 1 3.4 27.2 V15.8 A1.8 1.8 0 0 1 5.2 14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.2 14 H6.6 A1.8 1.8 0 0 1 8.4 15.8 V27.2 A1.8 1.8 0 0 1 6.6 29 H5.2 A1.8 1.8 0 0 1 3.4 27.2 V15.8 A1.8 1.8 0 0 1 5.2 14 Z" fill="#FFBE2E"/>
    <path class="sh" d="M5 17.3 A2.3 2.3 0 0 1 5 12.7 L15 12.7 A2.3 2.3 0 0 1 15 17.3 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 17.3 A2.3 2.3 0 0 1 5 12.7 L15 12.7 A2.3 2.3 0 0 1 15 17.3 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M5 27 H12 L20 20.4 H27 L31 26 L42.4 29.4 A3 3 0 0 1 44.6 32.4 V34 A2 2 0 0 1 42.6 36 H6 A2 2 0 0 1 4 34 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5 27 H12 L20 20.4 H27 L31 26 L42.4 29.4 A3 3 0 0 1 44.6 32.4 V34 A2 2 0 0 1 42.6 36 H6 A2 2 0 0 1 4 34 Z" fill="#FF5263"/>
    </g>
    <g data-part="driver">
    <path class="sh" d="M18.6 17.4 A5 5 0 1 0 28.6 17.4 A5 5 0 1 0 18.6 17.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.6 17.4 A5 5 0 1 0 28.6 17.4 A5 5 0 1 0 18.6 17.4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M5 36 A7 7 0 1 0 19 36 A7 7 0 1 0 5 36 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M5 36 A7 7 0 1 0 19 36 A7 7 0 1 0 5 36 Z" fill="#7A88B8"/>
    <path class="sh" d="M28 36 A7 7 0 1 0 42 36 A7 7 0 1 0 28 36 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M28 36 A7 7 0 1 0 42 36 A7 7 0 1 0 28 36 Z" fill="#7A88B8"/>
    <circle cx="12" cy="36" r="2.2" fill="#fff"/>
    <circle cx="35" cy="36" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wing">
    <path class="gap" d="M5.2 14 H6.6 A1.8 1.8 0 0 1 8.4 15.8 V27.2 A1.8 1.8 0 0 1 6.6 29 H5.2 A1.8 1.8 0 0 1 3.4 27.2 V15.8 A1.8 1.8 0 0 1 5.2 14 Z"/>
    <path d="M5.2 14 H6.6 A1.8 1.8 0 0 1 8.4 15.8 V27.2 A1.8 1.8 0 0 1 6.6 29 H5.2 A1.8 1.8 0 0 1 3.4 27.2 V15.8 A1.8 1.8 0 0 1 5.2 14 Z"/>
    <path class="gap" d="M5 17.3 A2.3 2.3 0 0 1 5 12.7 L15 12.7 A2.3 2.3 0 0 1 15 17.3 Z"/>
    <path d="M5 17.3 A2.3 2.3 0 0 1 5 12.7 L15 12.7 A2.3 2.3 0 0 1 15 17.3 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M5 27 H12 L20 20.4 H27 L31 26 L42.4 29.4 A3 3 0 0 1 44.6 32.4 V34 A2 2 0 0 1 42.6 36 H6 A2 2 0 0 1 4 34 Z"/>
    <path d="M5 27 H12 L20 20.4 H27 L31 26 L42.4 29.4 A3 3 0 0 1 44.6 32.4 V34 A2 2 0 0 1 42.6 36 H6 A2 2 0 0 1 4 34 Z"/>
    </g>
    <g data-part="driver">
    <path class="gap" d="M18.6 17.4 A5 5 0 1 0 28.6 17.4 A5 5 0 1 0 18.6 17.4 Z"/>
    <path d="M18.6 17.4 A5 5 0 1 0 28.6 17.4 A5 5 0 1 0 18.6 17.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M5 36 A7 7 0 1 0 19 36 A7 7 0 1 0 5 36 Z"/>
    <path d="M5 36 A7 7 0 1 0 19 36 A7 7 0 1 0 5 36 Z"/>
    <path class="gap" d="M28 36 A7 7 0 1 0 42 36 A7 7 0 1 0 28 36 Z"/>
    <path d="M28 36 A7 7 0 1 0 42 36 A7 7 0 1 0 28 36 Z"/>
    <circle class="ko" cx="12" cy="36" r="2.2"/>
    <circle class="ko" cx="35" cy="36" r="2.2"/>
    </g>`,
  line: `
    <g data-part="wing">
    <path class="s ac" d="M5.2 14 H6.6 A1.8 1.8 0 0 1 8.4 15.8 V27.2 A1.8 1.8 0 0 1 6.6 29 H5.2 A1.8 1.8 0 0 1 3.4 27.2 V15.8 A1.8 1.8 0 0 1 5.2 14 Z"/>
    <path class="s ac" d="M5 17.3 A2.3 2.3 0 0 1 5 12.7 L15 12.7 A2.3 2.3 0 0 1 15 17.3 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M5 27 H12 L20 20.4 H27 L31 26 L42.4 29.4 A3 3 0 0 1 44.6 32.4 V34 A2 2 0 0 1 42.6 36 H6 A2 2 0 0 1 4 34 Z"/>
    </g>
    <g data-part="driver">
    <path class="s ac" d="M18.6 17.4 A5 5 0 1 0 28.6 17.4 A5 5 0 1 0 18.6 17.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M5 36 A7 7 0 1 0 19 36 A7 7 0 1 0 5 36 Z"/>
    <path class="s ac" d="M28 36 A7 7 0 1 0 42 36 A7 7 0 1 0 28 36 Z"/>
    <circle class="dot" cx="12" cy="36" r="1.87"/>
    <circle class="dot" cx="35" cy="36" r="1.87"/>
    </g>`,
  pen: { 0: "M5.9 15.3 L5.9 27.7", 1: "M4.2 15 L15.8 15", 4: [10.4, 5.6], 5: [11.6, 5.6] },
  parts: { wing: null, body: null, driver: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [5, 0], hold: 50, sfx: "jet" },
    { verb: "slide", part: "wing", by: [5, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "driver", by: [5, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "wheels", by: [5, 0], hold: 50, sfx: "none" },
  ],
};
