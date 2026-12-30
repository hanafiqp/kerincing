// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drum-set", label: "Drum set", group: "Music", story: "Fills the room", color: "#FF5C93", accent: "#FFBE2E",
  body: "wood", size: 4,
  glass: { front: ["drums"], back: ["cymbals"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cymbals">
    <path class="sh" d="M3.91 13.14 A2.2 2.2 0 0 1 2.89 8.86 L15.49 5.86 A2.2 2.2 0 0 1 16.51 10.14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.91 13.14 A2.2 2.2 0 0 1 2.89 8.86 L15.49 5.86 A2.2 2.2 0 0 1 16.51 10.14 Z" fill="#FFBE2E"/>
    <path class="sh" d="M7.8 10 A1.8 1.8 0 0 1 11.4 10 L11.4 26 A1.8 1.8 0 0 1 7.8 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7.8 10 A1.8 1.8 0 0 1 11.4 10 L11.4 26 A1.8 1.8 0 0 1 7.8 26 Z" fill="#FFBE2E"/>
    <path class="sh" d="M31.49 10.14 A2.2 2.2 0 0 1 32.51 5.86 L45.11 8.86 A2.2 2.2 0 0 1 44.09 13.14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31.49 10.14 A2.2 2.2 0 0 1 32.51 5.86 L45.11 8.86 A2.2 2.2 0 0 1 44.09 13.14 Z" fill="#FFBE2E"/>
    <path class="sh" d="M36.6 10 A1.8 1.8 0 0 1 40.2 10 L40.2 26 A1.8 1.8 0 0 1 36.6 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.6 10 A1.8 1.8 0 0 1 40.2 10 L40.2 26 A1.8 1.8 0 0 1 36.6 26 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="drums">
    <path class="sh" d="M10.6 31 A13.4 13.4 0 1 0 37.4 31 A13.4 13.4 0 1 0 10.6 31 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M10.6 31 A13.4 13.4 0 1 0 37.4 31 A13.4 13.4 0 1 0 10.6 31 Z" fill="#FF5C93"/>
    <path class="sh" d="M15.4 13 H20.6 A2.4 2.4 0 0 1 23 15.4 V18.6 A2.4 2.4 0 0 1 20.6 21 H15.4 A2.4 2.4 0 0 1 13 18.6 V15.4 A2.4 2.4 0 0 1 15.4 13 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M15.4 13 H20.6 A2.4 2.4 0 0 1 23 15.4 V18.6 A2.4 2.4 0 0 1 20.6 21 H15.4 A2.4 2.4 0 0 1 13 18.6 V15.4 A2.4 2.4 0 0 1 15.4 13 Z" fill="#FF5C93"/>
    <path class="sh" d="M27.4 13 H32.6 A2.4 2.4 0 0 1 35 15.4 V18.6 A2.4 2.4 0 0 1 32.6 21 H27.4 A2.4 2.4 0 0 1 25 18.6 V15.4 A2.4 2.4 0 0 1 27.4 13 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M27.4 13 H32.6 A2.4 2.4 0 0 1 35 15.4 V18.6 A2.4 2.4 0 0 1 32.6 21 H27.4 A2.4 2.4 0 0 1 25 18.6 V15.4 A2.4 2.4 0 0 1 27.4 13 Z" fill="#FF5C93"/>
    <path d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z" fill="#ffdbe7"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cymbals">
    <path class="gap" d="M3.91 13.14 A2.2 2.2 0 0 1 2.89 8.86 L15.49 5.86 A2.2 2.2 0 0 1 16.51 10.14 Z"/>
    <path d="M3.91 13.14 A2.2 2.2 0 0 1 2.89 8.86 L15.49 5.86 A2.2 2.2 0 0 1 16.51 10.14 Z"/>
    <path class="gap" d="M7.8 10 A1.8 1.8 0 0 1 11.4 10 L11.4 26 A1.8 1.8 0 0 1 7.8 26 Z"/>
    <path d="M7.8 10 A1.8 1.8 0 0 1 11.4 10 L11.4 26 A1.8 1.8 0 0 1 7.8 26 Z"/>
    <path class="gap" d="M31.49 10.14 A2.2 2.2 0 0 1 32.51 5.86 L45.11 8.86 A2.2 2.2 0 0 1 44.09 13.14 Z"/>
    <path d="M31.49 10.14 A2.2 2.2 0 0 1 32.51 5.86 L45.11 8.86 A2.2 2.2 0 0 1 44.09 13.14 Z"/>
    <path class="gap" d="M36.6 10 A1.8 1.8 0 0 1 40.2 10 L40.2 26 A1.8 1.8 0 0 1 36.6 26 Z"/>
    <path d="M36.6 10 A1.8 1.8 0 0 1 40.2 10 L40.2 26 A1.8 1.8 0 0 1 36.6 26 Z"/>
    </g>
    <g data-part="drums">
    <path class="gap" d="M10.6 31 A13.4 13.4 0 1 0 37.4 31 A13.4 13.4 0 1 0 10.6 31 Z"/>
    <path d="M10.6 31 A13.4 13.4 0 1 0 37.4 31 A13.4 13.4 0 1 0 10.6 31 Z"/>
    <path class="gap" d="M15.4 13 H20.6 A2.4 2.4 0 0 1 23 15.4 V18.6 A2.4 2.4 0 0 1 20.6 21 H15.4 A2.4 2.4 0 0 1 13 18.6 V15.4 A2.4 2.4 0 0 1 15.4 13 Z"/>
    <path d="M15.4 13 H20.6 A2.4 2.4 0 0 1 23 15.4 V18.6 A2.4 2.4 0 0 1 20.6 21 H15.4 A2.4 2.4 0 0 1 13 18.6 V15.4 A2.4 2.4 0 0 1 15.4 13 Z"/>
    <path class="gap" d="M27.4 13 H32.6 A2.4 2.4 0 0 1 35 15.4 V18.6 A2.4 2.4 0 0 1 32.6 21 H27.4 A2.4 2.4 0 0 1 25 18.6 V15.4 A2.4 2.4 0 0 1 27.4 13 Z"/>
    <path d="M27.4 13 H32.6 A2.4 2.4 0 0 1 35 15.4 V18.6 A2.4 2.4 0 0 1 32.6 21 H27.4 A2.4 2.4 0 0 1 25 18.6 V15.4 A2.4 2.4 0 0 1 27.4 13 Z"/>
    <path class="ko" d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z"/>
    </g>`,
  line: `
    <g data-part="cymbals">
    <path class="s ac" d="M3.91 13.14 A2.2 2.2 0 0 1 2.89 8.86 L15.49 5.86 A2.2 2.2 0 0 1 16.51 10.14 Z"/>
    <path class="s ac" d="M7.8 10 A1.8 1.8 0 0 1 11.4 10 L11.4 26 A1.8 1.8 0 0 1 7.8 26 Z"/>
    <path class="s ac" d="M31.49 10.14 A2.2 2.2 0 0 1 32.51 5.86 L45.11 8.86 A2.2 2.2 0 0 1 44.09 13.14 Z"/>
    <path class="s ac" d="M36.6 10 A1.8 1.8 0 0 1 40.2 10 L40.2 26 A1.8 1.8 0 0 1 36.6 26 Z"/>
    </g>
    <g data-part="drums">
    <path class="s" d="M10.6 31 A13.4 13.4 0 1 0 37.4 31 A13.4 13.4 0 1 0 10.6 31 Z"/>
    <path class="s" d="M15.4 13 H20.6 A2.4 2.4 0 0 1 23 15.4 V18.6 A2.4 2.4 0 0 1 20.6 21 H15.4 A2.4 2.4 0 0 1 13 18.6 V15.4 A2.4 2.4 0 0 1 15.4 13 Z"/>
    <path class="s" d="M27.4 13 H32.6 A2.4 2.4 0 0 1 35 15.4 V18.6 A2.4 2.4 0 0 1 32.6 21 H27.4 A2.4 2.4 0 0 1 25 18.6 V15.4 A2.4 2.4 0 0 1 27.4 13 Z"/>
    <path class="s lt" d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z"/>
    </g>`,
  pen: { 0: "M2.72 11.16 L16.68 7.84", 1: "M9.6 9.7 L9.6 26.3", 2: "M31.32 7.84 L45.28 11.16", 3: "M38.4 9.7 L38.4 26.3", 4: [33.2, 6.2] },
  parts: { cymbals: null, drums: null },
  motion: [
    { verb: "press", part: "drums", depth: 2, sfx: "chop" },
    { verb: "ring", part: "cymbals", pivot: [24, 12], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "none" },
  ],
};
