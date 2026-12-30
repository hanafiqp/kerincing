// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crab", label: "Crab", group: "Sea animals", story: "Scuttles sideways", color: "#FF5263", accent: "#C92F45",
  body: "creature", size: 0.6,
  glass: { front: ["claws", "body"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="claws">
    <path class="sh" d="M13 21 L6.6 17 C2 12 4 5.4 9 4 L10 10.4 L15.4 7.4 C17.4 13 16 18 13 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 21 L6.6 17 C2 12 4 5.4 9 4 L10 10.4 L15.4 7.4 C17.4 13 16 18 13 21 Z" fill="#FF5263"/>
    <path class="sh" d="M35 21 L41.4 17 C46 12 44 5.4 39 4 L38 10.4 L32.6 7.4 C30.6 13 32 18 35 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M35 21 L41.4 17 C46 12 44 5.4 39 4 L38 10.4 L32.6 7.4 C30.6 13 32 18 35 21 Z" fill="#FF5263"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M11.07 31.23 A2 2 0 0 1 12.93 34.77 L5.33 38.77 A2 2 0 0 1 3.47 35.23 Z" fill="#992840" transform="translate(0 1.6)"/>
    <path d="M11.07 31.23 A2 2 0 0 1 12.93 34.77 L5.33 38.77 A2 2 0 0 1 3.47 35.23 Z" fill="#C92F45"/>
    <path class="sh" d="M12.54 35.63 A2 2 0 0 1 15.46 38.37 L9.46 44.77 A2 2 0 0 1 6.54 42.03 Z" fill="#992840" transform="translate(0 1.6)"/>
    <path d="M12.54 35.63 A2 2 0 0 1 15.46 38.37 L9.46 44.77 A2 2 0 0 1 6.54 42.03 Z" fill="#C92F45"/>
    <path class="sh" d="M35.07 34.77 A2 2 0 0 1 36.93 31.23 L44.53 35.23 A2 2 0 0 1 42.67 38.77 Z" fill="#992840" transform="translate(0 1.6)"/>
    <path d="M35.07 34.77 A2 2 0 0 1 36.93 31.23 L44.53 35.23 A2 2 0 0 1 42.67 38.77 Z" fill="#C92F45"/>
    <path class="sh" d="M32.54 38.37 A2 2 0 0 1 35.46 35.63 L41.46 42.03 A2 2 0 0 1 38.54 44.77 Z" fill="#992840" transform="translate(0 1.6)"/>
    <path d="M32.54 38.37 A2 2 0 0 1 35.46 35.63 L41.46 42.03 A2 2 0 0 1 38.54 44.77 Z" fill="#C92F45"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 17 C35 17 40 23 40 29.4 C40 36 33 40.6 24 40.6 C15 40.6 8 36 8 29.4 C8 23 13 17 24 17 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 17 C35 17 40 23 40 29.4 C40 36 33 40.6 24 40.6 C15 40.6 8 36 8 29.4 C8 23 13 17 24 17 Z" fill="#FF5263"/>
    <path d="M20 33 L22.4 34.6 L25.6 34.6 L28 33" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="26" r="2.3" fill="#c14256"/>
    <circle cx="30" cy="26" r="2.3" fill="#c14256"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="claws">
    <path class="gap" d="M13 21 L6.6 17 C2 12 4 5.4 9 4 L10 10.4 L15.4 7.4 C17.4 13 16 18 13 21 Z"/>
    <path d="M13 21 L6.6 17 C2 12 4 5.4 9 4 L10 10.4 L15.4 7.4 C17.4 13 16 18 13 21 Z"/>
    <path class="gap" d="M35 21 L41.4 17 C46 12 44 5.4 39 4 L38 10.4 L32.6 7.4 C30.6 13 32 18 35 21 Z"/>
    <path d="M35 21 L41.4 17 C46 12 44 5.4 39 4 L38 10.4 L32.6 7.4 C30.6 13 32 18 35 21 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M11.07 31.23 A2 2 0 0 1 12.93 34.77 L5.33 38.77 A2 2 0 0 1 3.47 35.23 Z"/>
    <path d="M11.07 31.23 A2 2 0 0 1 12.93 34.77 L5.33 38.77 A2 2 0 0 1 3.47 35.23 Z"/>
    <path class="gap" d="M12.54 35.63 A2 2 0 0 1 15.46 38.37 L9.46 44.77 A2 2 0 0 1 6.54 42.03 Z"/>
    <path d="M12.54 35.63 A2 2 0 0 1 15.46 38.37 L9.46 44.77 A2 2 0 0 1 6.54 42.03 Z"/>
    <path class="gap" d="M35.07 34.77 A2 2 0 0 1 36.93 31.23 L44.53 35.23 A2 2 0 0 1 42.67 38.77 Z"/>
    <path d="M35.07 34.77 A2 2 0 0 1 36.93 31.23 L44.53 35.23 A2 2 0 0 1 42.67 38.77 Z"/>
    <path class="gap" d="M32.54 38.37 A2 2 0 0 1 35.46 35.63 L41.46 42.03 A2 2 0 0 1 38.54 44.77 Z"/>
    <path d="M32.54 38.37 A2 2 0 0 1 35.46 35.63 L41.46 42.03 A2 2 0 0 1 38.54 44.77 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 17 C35 17 40 23 40 29.4 C40 36 33 40.6 24 40.6 C15 40.6 8 36 8 29.4 C8 23 13 17 24 17 Z"/>
    <path d="M24 17 C35 17 40 23 40 29.4 C40 36 33 40.6 24 40.6 C15 40.6 8 36 8 29.4 C8 23 13 17 24 17 Z"/>
    <path class="ko" d="M19.94 33.09 Q19.22 34.17 20.3 34.89 L21.31 35.56 Q21.97 36 22.77 36 L25.23 36 Q26.03 36 26.69 35.56 L27.7 34.89 Q28.78 34.17 28.06 33.09 L27.9 32.85 Q27.22 31.83 26.2 32.51 L25.84 32.75 Q25.17 33.2 24.37 33.2 L23.63 33.2 Q22.83 33.2 22.16 32.75 L21.8 32.51 Q20.78 31.83 20.1 32.85 Z"/>
    <circle class="ko" cx="18" cy="26" r="2.3"/>
    <circle class="ko" cx="30" cy="26" r="2.3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="claws">
    <path class="s" d="M13 21 L6.6 17 C2 12 4 5.4 9 4 L10 10.4 L15.4 7.4 C17.4 13 16 18 13 21 Z"/>
    <path class="s" d="M35 21 L41.4 17 C46 12 44 5.4 39 4 L38 10.4 L32.6 7.4 C30.6 13 32 18 35 21 Z"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M11.07 31.23 A2 2 0 0 1 12.93 34.77 L5.33 38.77 A2 2 0 0 1 3.47 35.23 Z"/>
    <path class="s ac" d="M12.54 35.63 A2 2 0 0 1 15.46 38.37 L9.46 44.77 A2 2 0 0 1 6.54 42.03 Z"/>
    <path class="s ac" d="M35.07 34.77 A2 2 0 0 1 36.93 31.23 L44.53 35.23 A2 2 0 0 1 42.67 38.77 Z"/>
    <path class="s ac" d="M32.54 38.37 A2 2 0 0 1 35.46 35.63 L41.46 42.03 A2 2 0 0 1 38.54 44.77 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 17 C35 17 40 23 40 29.4 C40 36 33 40.6 24 40.6 C15 40.6 8 36 8 29.4 C8 23 13 17 24 17 Z"/>
    <path d="M20 33 L22.4 34.6 L25.6 34.6 L28 33"/>
    <circle class="dot" cx="18" cy="26" r="1.95"/>
    <circle class="dot" cx="30" cy="26" r="1.95"/>
    </g>
    </g>`,
  pen: { 2: "M12.44 32.77 L3.96 37.23", 3: "M14.34 36.64 L7.66 43.76", 4: "M35.56 32.77 L44.04 37.23", 5: "M33.66 36.64 L40.34 43.76", 6: [41, 6.4] },
  parts: { all: null, claws: "all", legs: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 90, sfx: "typing" },
  ],
};
