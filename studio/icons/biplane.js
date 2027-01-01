// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "biplane", label: "Biplane", group: "Aircraft", story: "Scarf out, goggles on", color: "#FFBE2E", accent: "#FF5263",
  body: "metal", size: 5,
  glass: { front: ["wings", "struts", "body", "wheels"], back: [], top: ["prop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wings">
    <path class="sh" d="M5 15.7 A2.7 2.7 0 0 1 5 10.3 L43 10.3 A2.7 2.7 0 0 1 43 15.7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5 15.7 A2.7 2.7 0 0 1 5 10.3 L43 10.3 A2.7 2.7 0 0 1 43 15.7 Z" fill="#FF5263"/>
    <path class="sh" d="M8 35.7 A2.7 2.7 0 0 1 8 30.3 L40 30.3 A2.7 2.7 0 0 1 40 35.7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 35.7 A2.7 2.7 0 0 1 8 30.3 L40 30.3 A2.7 2.7 0 0 1 40 35.7 Z" fill="#FF5263"/>
    </g>
    <g data-part="struts">
    <path class="sh" d="M9.4 14 A1.6 1.6 0 0 1 12.6 14 L12.6 32 A1.6 1.6 0 0 1 9.4 32 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M9.4 14 A1.6 1.6 0 0 1 12.6 14 L12.6 32 A1.6 1.6 0 0 1 9.4 32 Z" fill="#26315C"/>
    <path class="sh" d="M35.4 14 A1.6 1.6 0 0 1 38.6 14 L38.6 32 A1.6 1.6 0 0 1 35.4 32 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M35.4 14 A1.6 1.6 0 0 1 38.6 14 L38.6 32 A1.6 1.6 0 0 1 35.4 32 Z" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M14.6 23.4 A9.4 9.4 0 1 0 33.4 23.4 A9.4 9.4 0 1 0 14.6 23.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14.6 23.4 A9.4 9.4 0 1 0 33.4 23.4 A9.4 9.4 0 1 0 14.6 23.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="prop">
    <path class="sh" d="M34.54 16.13 A2 2 62 0 1 36.42 19.66 L14.34 31.4 A2 2 62 0 1 12.47 27.87 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M34.54 16.13 A2 2 62 0 1 36.42 19.66 L14.34 31.4 A2 2 62 0 1 12.47 27.87 Z" fill="#26315C"/>
    <path class="sh" d="M20.8 23.4 A3.2 3.2 0 1 0 27.2 23.4 A3.2 3.2 0 1 0 20.8 23.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M20.8 23.4 A3.2 3.2 0 1 0 27.2 23.4 A3.2 3.2 0 1 0 20.8 23.4 Z" fill="#26315C"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M13.2 41.4 A3.8 3.8 0 1 0 20.8 41.4 A3.8 3.8 0 1 0 13.2 41.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M13.2 41.4 A3.8 3.8 0 1 0 20.8 41.4 A3.8 3.8 0 1 0 13.2 41.4 Z" fill="#26315C"/>
    <path class="sh" d="M27.2 41.4 A3.8 3.8 0 1 0 34.8 41.4 A3.8 3.8 0 1 0 27.2 41.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M27.2 41.4 A3.8 3.8 0 1 0 34.8 41.4 A3.8 3.8 0 1 0 27.2 41.4 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wings">
    <path class="gap" d="M5 15.7 A2.7 2.7 0 0 1 5 10.3 L43 10.3 A2.7 2.7 0 0 1 43 15.7 Z"/>
    <path d="M5 15.7 A2.7 2.7 0 0 1 5 10.3 L43 10.3 A2.7 2.7 0 0 1 43 15.7 Z"/>
    <path class="gap" d="M8 35.7 A2.7 2.7 0 0 1 8 30.3 L40 30.3 A2.7 2.7 0 0 1 40 35.7 Z"/>
    <path d="M8 35.7 A2.7 2.7 0 0 1 8 30.3 L40 30.3 A2.7 2.7 0 0 1 40 35.7 Z"/>
    </g>
    <g data-part="struts">
    <path class="gap" d="M9.4 14 A1.6 1.6 0 0 1 12.6 14 L12.6 32 A1.6 1.6 0 0 1 9.4 32 Z"/>
    <path d="M9.4 14 A1.6 1.6 0 0 1 12.6 14 L12.6 32 A1.6 1.6 0 0 1 9.4 32 Z"/>
    <path class="gap" d="M35.4 14 A1.6 1.6 0 0 1 38.6 14 L38.6 32 A1.6 1.6 0 0 1 35.4 32 Z"/>
    <path d="M35.4 14 A1.6 1.6 0 0 1 38.6 14 L38.6 32 A1.6 1.6 0 0 1 35.4 32 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M14.6 23.4 A9.4 9.4 0 1 0 33.4 23.4 A9.4 9.4 0 1 0 14.6 23.4 Z"/>
    <path d="M14.6 23.4 A9.4 9.4 0 1 0 33.4 23.4 A9.4 9.4 0 1 0 14.6 23.4 Z"/>
    </g>
    <g data-part="prop">
    <path class="gap" d="M34.54 16.13 A2 2 62 0 1 36.42 19.66 L14.34 31.4 A2 2 62 0 1 12.47 27.87 Z"/>
    <path d="M34.54 16.13 A2 2 62 0 1 36.42 19.66 L14.34 31.4 A2 2 62 0 1 12.47 27.87 Z"/>
    <path class="gap" d="M20.8 23.4 A3.2 3.2 0 1 0 27.2 23.4 A3.2 3.2 0 1 0 20.8 23.4 Z"/>
    <path d="M20.8 23.4 A3.2 3.2 0 1 0 27.2 23.4 A3.2 3.2 0 1 0 20.8 23.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M13.2 41.4 A3.8 3.8 0 1 0 20.8 41.4 A3.8 3.8 0 1 0 13.2 41.4 Z"/>
    <path d="M13.2 41.4 A3.8 3.8 0 1 0 20.8 41.4 A3.8 3.8 0 1 0 13.2 41.4 Z"/>
    <path class="gap" d="M27.2 41.4 A3.8 3.8 0 1 0 34.8 41.4 A3.8 3.8 0 1 0 27.2 41.4 Z"/>
    <path d="M27.2 41.4 A3.8 3.8 0 1 0 34.8 41.4 A3.8 3.8 0 1 0 27.2 41.4 Z"/>
    </g>`,
  line: `
    <g data-part="wings">
    <path class="s ac" d="M5 15.7 A2.7 2.7 0 0 1 5 10.3 L43 10.3 A2.7 2.7 0 0 1 43 15.7 Z"/>
    <path class="s ac" d="M8 35.7 A2.7 2.7 0 0 1 8 30.3 L40 30.3 A2.7 2.7 0 0 1 40 35.7 Z"/>
    </g>
    <g data-part="struts">
    <path class="s ac" d="M9.4 14 A1.6 1.6 0 0 1 12.6 14 L12.6 32 A1.6 1.6 0 0 1 9.4 32 Z"/>
    <path class="s ac" d="M35.4 14 A1.6 1.6 0 0 1 38.6 14 L38.6 32 A1.6 1.6 0 0 1 35.4 32 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M14.6 23.4 A9.4 9.4 0 1 0 33.4 23.4 A9.4 9.4 0 1 0 14.6 23.4 Z"/>
    </g>
    <g data-part="prop">
    <path class="s ac" d="M34.54 16.13 A2 2 62 0 1 36.42 19.66 L14.34 31.4 A2 2 62 0 1 12.47 27.87 Z"/>
    <path class="s ac" d="M20.8 23.4 A3.2 3.2 0 1 0 27.2 23.4 A3.2 3.2 0 1 0 20.8 23.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M13.2 41.4 A3.8 3.8 0 1 0 20.8 41.4 A3.8 3.8 0 1 0 13.2 41.4 Z"/>
    <path class="s ac" d="M27.2 41.4 A3.8 3.8 0 1 0 34.8 41.4 A3.8 3.8 0 1 0 27.2 41.4 Z"/>
    </g>`,
  pen: { 0: "M3.8 13 L44.2 13", 1: "M6.8 33 L41.2 33", 2: "M11 13.9 L11 32.1", 3: "M37 13.9 L37 32.1", 4: [52.4, 6.2], 5: "M35.92 17.66 L12.96 29.87" },
  parts: { wings: null, struts: null, body: null, prop: null, wheels: null },
  motion: [
    { verb: "spin", part: "prop", pivot: [24, 23.4], turns: 1, duration: 800, sfx: "rotor" },
  ],
};
