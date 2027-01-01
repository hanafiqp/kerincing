// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sambal-cobek", label: "Sambal cobek", group: "Indonesia", story: "Three chilies. No, five", color: "#5D6784", accent: "#FF5263",
  body: "stone", size: 1.4,
  glass: { front: ["chili", "bowl"], back: ["pestle"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="chili">
    <path class="sh" d="M13 20 C14 13 21 11 28 14 L33 10 L35 13 L31 17 C31 22 26 25 20 24 C16 23.4 13 22 13 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 20 C14 13 21 11 28 14 L33 10 L35 13 L31 17 C31 22 26 25 20 24 C16 23.4 13 22 13 20 Z" fill="#FF5263"/>
    </g>
    <g data-part="pestle">
    <path class="sh" d="M26.35 20.35 Q28.47 22.47 30.6 20.35 L41.35 9.6 Q43.47 7.47 41.35 5.35 L40.65 4.65 Q38.53 2.53 36.4 4.65 L25.65 15.4 Q23.53 17.53 25.65 19.65 Z" fill="#49516e" transform="translate(0 1.6)"/>
    <path d="M26.35 20.35 Q28.47 22.47 30.6 20.35 L41.35 9.6 Q43.47 7.47 41.35 5.35 L40.65 4.65 Q38.53 2.53 36.4 4.65 L25.65 15.4 Q23.53 17.53 25.65 19.65 Z" fill="#5D6784"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M3 23 H45 C44 34 38 39.6 31 40 V44.6 H17 V40 C10 39.6 4 34 3 23 Z" fill="#49516e" transform="translate(0 1.6)"/>
    <path d="M3 23 H45 C44 34 38 39.6 31 40 V44.6 H17 V40 C10 39.6 4 34 3 23 Z" fill="#5D6784"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="chili">
    <path class="gap" d="M13 20 C14 13 21 11 28 14 L33 10 L35 13 L31 17 C31 22 26 25 20 24 C16 23.4 13 22 13 20 Z"/>
    <path d="M13 20 C14 13 21 11 28 14 L33 10 L35 13 L31 17 C31 22 26 25 20 24 C16 23.4 13 22 13 20 Z"/>
    </g>
    <g data-part="pestle">
    <path class="gap" d="M26.35 20.35 Q28.47 22.47 30.6 20.35 L41.35 9.6 Q43.47 7.47 41.35 5.35 L40.65 4.65 Q38.53 2.53 36.4 4.65 L25.65 15.4 Q23.53 17.53 25.65 19.65 Z"/>
    <path d="M26.35 20.35 Q28.47 22.47 30.6 20.35 L41.35 9.6 Q43.47 7.47 41.35 5.35 L40.65 4.65 Q38.53 2.53 36.4 4.65 L25.65 15.4 Q23.53 17.53 25.65 19.65 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M3 23 H45 C44 34 38 39.6 31 40 V44.6 H17 V40 C10 39.6 4 34 3 23 Z"/>
    <path d="M3 23 H45 C44 34 38 39.6 31 40 V44.6 H17 V40 C10 39.6 4 34 3 23 Z"/>
    </g>`,
  line: `
    <g data-part="chili">
    <path class="s ac" d="M13 20 C14 13 21 11 28 14 L33 10 L35 13 L31 17 C31 22 26 25 20 24 C16 23.4 13 22 13 20 Z"/>
    </g>
    <g data-part="pestle">
    <path class="s" d="M26.35 20.35 Q28.47 22.47 30.6 20.35 L41.35 9.6 Q43.47 7.47 41.35 5.35 L40.65 4.65 Q38.53 2.53 36.4 4.65 L25.65 15.4 Q23.53 17.53 25.65 19.65 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M3 23 H45 C44 34 38 39.6 31 40 V44.6 H17 V40 C10 39.6 4 34 3 23 Z"/>
    </g>`,
  pen: { 0: "M34.28 15.84 L22.21 18.42 L14.67 17.4", 1: "M26 20 L41 5", 2: [32.6, 7.4] },
  parts: { chili: null, pestle: null, bowl: null },
  motion: [
    { verb: "slide", part: "pestle", by: [-3, 3], hold: 50, sfx: "rasp" },
  ],
};
