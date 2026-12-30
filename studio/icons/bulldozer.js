// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bulldozer", label: "Bulldozer", group: "Vehicles", story: "Pushes a pile of dirt", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["blade", "tracks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="blade">
    <path class="sh" d="M39 18 C36.6 26 38 33 44.4 40 H37 C32.6 33 32 26 34 18 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M39 18 C36.6 26 38 33 44.4 40 H37 C32.6 33 32 26 34 18 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 8 H22 A2.4 2.4 0 0 1 24.4 10.4 V17 H30 A2.4 2.4 0 0 1 32 19.4 V28 H6 V10 A2 2 0 0 1 8 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 8 H22 A2.4 2.4 0 0 1 24.4 10.4 V17 H30 A2.4 2.4 0 0 1 32 19.4 V28 H6 V10 A2 2 0 0 1 8 8 Z" fill="#FFBE2E"/>
    <path d="M12.4 12 H19 A1.4 1.4 0 0 1 20.4 13.4 V18.6 A1.4 1.4 0 0 1 19 20 H12.4 A1.4 1.4 0 0 1 11 18.6 V13.4 A1.4 1.4 0 0 1 12.4 12 Z" fill="#fff1d1"/>
    </g>
    <g data-part="tracks">
    <path class="sh" d="M10.6 28 H25.2 A7 7 0 0 1 32.2 35 V35 A7 7 0 0 1 25.2 42 H10.6 A7 7 0 0 1 3.6 35 V35 A7 7 0 0 1 10.6 28 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M10.6 28 H25.2 A7 7 0 0 1 32.2 35 V35 A7 7 0 0 1 25.2 42 H10.6 A7 7 0 0 1 3.6 35 V35 A7 7 0 0 1 10.6 28 Z" fill="#7A88B8"/>
    <circle cx="10.6" cy="35" r="2.4" fill="#fff"/>
    <circle cx="17.8" cy="35" r="2.4" fill="#fff"/>
    <circle cx="25" cy="35" r="2.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="blade">
    <path class="gap" d="M39 18 C36.6 26 38 33 44.4 40 H37 C32.6 33 32 26 34 18 Z"/>
    <path d="M39 18 C36.6 26 38 33 44.4 40 H37 C32.6 33 32 26 34 18 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 8 H22 A2.4 2.4 0 0 1 24.4 10.4 V17 H30 A2.4 2.4 0 0 1 32 19.4 V28 H6 V10 A2 2 0 0 1 8 8 Z"/>
    <path d="M8 8 H22 A2.4 2.4 0 0 1 24.4 10.4 V17 H30 A2.4 2.4 0 0 1 32 19.4 V28 H6 V10 A2 2 0 0 1 8 8 Z"/>
    <path class="ko" d="M12.4 12 H19 A1.4 1.4 0 0 1 20.4 13.4 V18.6 A1.4 1.4 0 0 1 19 20 H12.4 A1.4 1.4 0 0 1 11 18.6 V13.4 A1.4 1.4 0 0 1 12.4 12 Z"/>
    </g>
    <g data-part="tracks">
    <path class="gap" d="M10.6 28 H25.2 A7 7 0 0 1 32.2 35 V35 A7 7 0 0 1 25.2 42 H10.6 A7 7 0 0 1 3.6 35 V35 A7 7 0 0 1 10.6 28 Z"/>
    <path d="M10.6 28 H25.2 A7 7 0 0 1 32.2 35 V35 A7 7 0 0 1 25.2 42 H10.6 A7 7 0 0 1 3.6 35 V35 A7 7 0 0 1 10.6 28 Z"/>
    <circle class="ko" cx="10.6" cy="35" r="2.4"/>
    <circle class="ko" cx="17.8" cy="35" r="2.4"/>
    <circle class="ko" cx="25" cy="35" r="2.4"/>
    </g>`,
  line: `
    <g data-part="blade">
    <path class="s ac" d="M39 18 C36.6 26 38 33 44.4 40 H37 C32.6 33 32 26 34 18 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 8 H22 A2.4 2.4 0 0 1 24.4 10.4 V17 H30 A2.4 2.4 0 0 1 32 19.4 V28 H6 V10 A2 2 0 0 1 8 8 Z"/>
    <path class="s lt" d="M12.4 12 H19 A1.4 1.4 0 0 1 20.4 13.4 V18.6 A1.4 1.4 0 0 1 19 20 H12.4 A1.4 1.4 0 0 1 11 18.6 V13.4 A1.4 1.4 0 0 1 12.4 12 Z"/>
    </g>
    <g data-part="tracks">
    <path class="s ac" d="M10.6 28 H25.2 A7 7 0 0 1 32.2 35 V35 A7 7 0 0 1 25.2 42 H10.6 A7 7 0 0 1 3.6 35 V35 A7 7 0 0 1 10.6 28 Z"/>
    <circle class="dot" cx="10.6" cy="35" r="2.04"/>
    <circle class="dot" cx="17.8" cy="35" r="2.04"/>
    <circle class="dot" cx="25" cy="35" r="2.04"/>
    </g>`,
  pen: { 1: [5.6, 6.5], 3: [38, 5.7] },
  parts: { blade: null, body: null, tracks: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "motor" },
    { verb: "slide", part: "tracks", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "blade", by: [4, 0], hold: 50, sfx: "none" },
  ],
};
