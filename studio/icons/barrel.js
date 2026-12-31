// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barrel", label: "Barrel", group: "Everyday things", story: "Rolls a little", color: "#A9683A", accent: "#FFBE2E",
  body: "wood", size: 2.2,
  glass: { front: ["barrel"], back: [], top: ["hoops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="barrel">
    <path class="sh" d="M13 4 H35 C41 15 41 33 35 44 H13 C7 33 7 15 13 4 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M13 4 H35 C41 15 41 33 35 44 H13 C7 33 7 15 13 4 Z" fill="#A9683A"/>
    <path d="M19 8 L19 40 M29 8 L29 40" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hoops">
    <path class="sh" d="M8.8 12 H39.2 A1.8 1.8 0 0 1 41 13.8 V15.6 A1.8 1.8 0 0 1 39.2 17.4 H8.8 A1.8 1.8 0 0 1 7 15.6 V13.8 A1.8 1.8 0 0 1 8.8 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.8 12 H39.2 A1.8 1.8 0 0 1 41 13.8 V15.6 A1.8 1.8 0 0 1 39.2 17.4 H8.8 A1.8 1.8 0 0 1 7 15.6 V13.8 A1.8 1.8 0 0 1 8.8 12 Z" fill="#FFBE2E"/>
    <path class="sh" d="M8.8 31 H39.2 A1.8 1.8 0 0 1 41 32.8 V34.6 A1.8 1.8 0 0 1 39.2 36.4 H8.8 A1.8 1.8 0 0 1 7 34.6 V32.8 A1.8 1.8 0 0 1 8.8 31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.8 31 H39.2 A1.8 1.8 0 0 1 41 32.8 V34.6 A1.8 1.8 0 0 1 39.2 36.4 H8.8 A1.8 1.8 0 0 1 7 34.6 V32.8 A1.8 1.8 0 0 1 8.8 31 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="gap" d="M13 4 H35 C41 15 41 33 35 44 H13 C7 33 7 15 13 4 Z"/>
    <path d="M13 4 H35 C41 15 41 33 35 44 H13 C7 33 7 15 13 4 Z"/>
    <path class="ko" d="M18.9 8 Q17.6 8 17.6 9.3 L17.6 38.7 Q17.6 40 18.9 40 L19.1 40 Q20.4 40 20.4 38.7 L20.4 9.3 Q20.4 8 19.1 8 Z"/>
    <path class="ko" d="M28.9 8 Q27.6 8 27.6 9.3 L27.6 38.7 Q27.6 40 28.9 40 L29.1 40 Q30.4 40 30.4 38.7 L30.4 9.3 Q30.4 8 29.1 8 Z"/>
    </g>
    <g data-part="hoops">
    <path class="gap" d="M8.8 12 H39.2 A1.8 1.8 0 0 1 41 13.8 V15.6 A1.8 1.8 0 0 1 39.2 17.4 H8.8 A1.8 1.8 0 0 1 7 15.6 V13.8 A1.8 1.8 0 0 1 8.8 12 Z"/>
    <path d="M8.8 12 H39.2 A1.8 1.8 0 0 1 41 13.8 V15.6 A1.8 1.8 0 0 1 39.2 17.4 H8.8 A1.8 1.8 0 0 1 7 15.6 V13.8 A1.8 1.8 0 0 1 8.8 12 Z"/>
    <path class="gap" d="M8.8 31 H39.2 A1.8 1.8 0 0 1 41 32.8 V34.6 A1.8 1.8 0 0 1 39.2 36.4 H8.8 A1.8 1.8 0 0 1 7 34.6 V32.8 A1.8 1.8 0 0 1 8.8 31 Z"/>
    <path d="M8.8 31 H39.2 A1.8 1.8 0 0 1 41 32.8 V34.6 A1.8 1.8 0 0 1 39.2 36.4 H8.8 A1.8 1.8 0 0 1 7 34.6 V32.8 A1.8 1.8 0 0 1 8.8 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="barrel">
    <path class="s" d="M13 4 H35 C41 15 41 33 35 44 H13 C7 33 7 15 13 4 Z"/>
    <path d="M19 8 L19 40 M29 8 L29 40"/>
    </g>
    <g data-part="hoops">
    <path class="s ac" d="M8.8 12 H39.2 A1.8 1.8 0 0 1 41 13.8 V15.6 A1.8 1.8 0 0 1 39.2 17.4 H8.8 A1.8 1.8 0 0 1 7 15.6 V13.8 A1.8 1.8 0 0 1 8.8 12 Z"/>
    <path class="s ac" d="M8.8 31 H39.2 A1.8 1.8 0 0 1 41 32.8 V34.6 A1.8 1.8 0 0 1 39.2 36.4 H8.8 A1.8 1.8 0 0 1 7 34.6 V32.8 A1.8 1.8 0 0 1 8.8 31 Z"/>
    </g>
    </g>`,
  pen: { 0: [12.8, 7.4], 2: "M8.3 14.7 L39.7 14.7", 3: "M8.3 33.7 L39.7 33.7" },
  parts: { all: null, barrel: "all", hoops: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
