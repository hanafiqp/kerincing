// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "excavator", label: "Excavator", group: "Vehicles", story: "Digs in", color: "#FF8A3D", accent: "#7C8DB5",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["arm", "tracks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arm">
    <path class="sh" d="M19.25 21.17 Q21.08 22.39 22.3 20.56 L28.37 11.46 Q29.48 9.79 30.96 11.13 L35.01 14.78 Q36.5 16.11 36.5 18.11 L36.5 23.8 Q36.5 26 38.7 26 L39.3 26 Q41.5 26 41.5 23.8 L41.5 15.89 Q41.5 13.89 40.01 12.55 L30.01 3.55 Q28.52 2.21 27.41 3.87 L18.14 17.78 Q16.92 19.61 18.75 20.83 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M19.25 21.17 Q21.08 22.39 22.3 20.56 L28.37 11.46 Q29.48 9.79 30.96 11.13 L35.01 14.78 Q36.5 16.11 36.5 18.11 L36.5 23.8 Q36.5 26 38.7 26 L39.3 26 Q41.5 26 41.5 23.8 L41.5 15.89 Q41.5 13.89 40.01 12.55 L30.01 3.55 Q28.52 2.21 27.41 3.87 L18.14 17.78 Q16.92 19.61 18.75 20.83 Z" fill="#7C8DB5"/>
    <path class="sh" d="M34 25 H44.4 V31 A5.4 5.4 0 0 1 33.6 31.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M34 25 H44.4 V31 A5.4 5.4 0 0 1 33.6 31.4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M6 13 H16 A3 3 0 0 1 19 16 V19.6 H25 V29 H4 V15 A2 2 0 0 1 6 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 13 H16 A3 3 0 0 1 19 16 V19.6 H25 V29 H4 V15 A2 2 0 0 1 6 13 Z" fill="#FF8A3D"/>
    <path d="M9.2 16.6 H13.8 A1.2 1.2 0 0 1 15 17.8 V22 A1.2 1.2 0 0 1 13.8 23.2 H9.2 A1.2 1.2 0 0 1 8 22 V17.8 A1.2 1.2 0 0 1 9.2 16.6 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="tracks">
    <path class="sh" d="M9.4 30 H22.6 A6.4 6.4 0 0 1 29 36.4 V36.6 A6.4 6.4 0 0 1 22.6 43 H9.4 A6.4 6.4 0 0 1 3 36.6 V36.4 A6.4 6.4 0 0 1 9.4 30 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M9.4 30 H22.6 A6.4 6.4 0 0 1 29 36.4 V36.6 A6.4 6.4 0 0 1 22.6 43 H9.4 A6.4 6.4 0 0 1 3 36.6 V36.4 A6.4 6.4 0 0 1 9.4 30 Z" fill="#7A88B8"/>
    <circle cx="9.6" cy="36.5" r="2.3" fill="#fff"/>
    <circle cx="16" cy="36.5" r="2.3" fill="#fff"/>
    <circle cx="22.4" cy="36.5" r="2.3" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arm">
    <path class="gap" d="M19.25 21.17 Q21.08 22.39 22.3 20.56 L28.37 11.46 Q29.48 9.79 30.96 11.13 L35.01 14.78 Q36.5 16.11 36.5 18.11 L36.5 23.8 Q36.5 26 38.7 26 L39.3 26 Q41.5 26 41.5 23.8 L41.5 15.89 Q41.5 13.89 40.01 12.55 L30.01 3.55 Q28.52 2.21 27.41 3.87 L18.14 17.78 Q16.92 19.61 18.75 20.83 Z"/>
    <path d="M19.25 21.17 Q21.08 22.39 22.3 20.56 L28.37 11.46 Q29.48 9.79 30.96 11.13 L35.01 14.78 Q36.5 16.11 36.5 18.11 L36.5 23.8 Q36.5 26 38.7 26 L39.3 26 Q41.5 26 41.5 23.8 L41.5 15.89 Q41.5 13.89 40.01 12.55 L30.01 3.55 Q28.52 2.21 27.41 3.87 L18.14 17.78 Q16.92 19.61 18.75 20.83 Z"/>
    <path class="gap" d="M34 25 H44.4 V31 A5.4 5.4 0 0 1 33.6 31.4 Z"/>
    <path d="M34 25 H44.4 V31 A5.4 5.4 0 0 1 33.6 31.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M6 13 H16 A3 3 0 0 1 19 16 V19.6 H25 V29 H4 V15 A2 2 0 0 1 6 13 Z"/>
    <path d="M6 13 H16 A3 3 0 0 1 19 16 V19.6 H25 V29 H4 V15 A2 2 0 0 1 6 13 Z"/>
    <path class="ko" d="M9.2 16.6 H13.8 A1.2 1.2 0 0 1 15 17.8 V22 A1.2 1.2 0 0 1 13.8 23.2 H9.2 A1.2 1.2 0 0 1 8 22 V17.8 A1.2 1.2 0 0 1 9.2 16.6 Z"/>
    </g>
    <g data-part="tracks">
    <path class="gap" d="M9.4 30 H22.6 A6.4 6.4 0 0 1 29 36.4 V36.6 A6.4 6.4 0 0 1 22.6 43 H9.4 A6.4 6.4 0 0 1 3 36.6 V36.4 A6.4 6.4 0 0 1 9.4 30 Z"/>
    <path d="M9.4 30 H22.6 A6.4 6.4 0 0 1 29 36.4 V36.6 A6.4 6.4 0 0 1 22.6 43 H9.4 A6.4 6.4 0 0 1 3 36.6 V36.4 A6.4 6.4 0 0 1 9.4 30 Z"/>
    <circle class="ko" cx="9.6" cy="36.5" r="2.3"/>
    <circle class="ko" cx="16" cy="36.5" r="2.3"/>
    <circle class="ko" cx="22.4" cy="36.5" r="2.3"/>
    </g>`,
  line: `
    <g data-part="arm">
    <path class="s ac" d="M19.25 21.17 Q21.08 22.39 22.3 20.56 L28.37 11.46 Q29.48 9.79 30.96 11.13 L35.01 14.78 Q36.5 16.11 36.5 18.11 L36.5 23.8 Q36.5 26 38.7 26 L39.3 26 Q41.5 26 41.5 23.8 L41.5 15.89 Q41.5 13.89 40.01 12.55 L30.01 3.55 Q28.52 2.21 27.41 3.87 L18.14 17.78 Q16.92 19.61 18.75 20.83 Z"/>
    <path class="s ac" d="M34 25 H44.4 V31 A5.4 5.4 0 0 1 33.6 31.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M6 13 H16 A3 3 0 0 1 19 16 V19.6 H25 V29 H4 V15 A2 2 0 0 1 6 13 Z"/>
    <path class="s lt" d="M9.2 16.6 H13.8 A1.2 1.2 0 0 1 15 17.8 V22 A1.2 1.2 0 0 1 13.8 23.2 H9.2 A1.2 1.2 0 0 1 8 22 V17.8 A1.2 1.2 0 0 1 9.2 16.6 Z"/>
    </g>
    <g data-part="tracks">
    <path class="s ac" d="M9.4 30 H22.6 A6.4 6.4 0 0 1 29 36.4 V36.6 A6.4 6.4 0 0 1 22.6 43 H9.4 A6.4 6.4 0 0 1 3 36.6 V36.4 A6.4 6.4 0 0 1 9.4 30 Z"/>
    <circle class="dot" cx="9.6" cy="36.5" r="1.95"/>
    <circle class="dot" cx="16" cy="36.5" r="1.95"/>
    <circle class="dot" cx="22.4" cy="36.5" r="1.95"/>
    </g>`,
  pen: { 0: "M19 21 L27.34 8.5 Q29 6 31.23 8.01 L36.77 12.99 Q39 15 39 18 L39 26", 2: [2.6, 5.6], 4: [20.6, 5.6] },
  parts: { arm: null, body: null, tracks: null },
  motion: [
    { verb: "ring", part: "arm", pivot: [19, 21], amp: 9, cycles: 1, tone: "none", sfx: "crunch" },
  ],
};
