// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garage-off", label: "Garage off", group: "Building actions", story: "Door rolls up, line strikes it out", color: "#4A90FF", accent: "#FF5263", accent2: "#FF5263",
  body: "metal", size: 5,
  glass: { front: ["mark"], back: ["base"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z" fill="#4A90FF"/>
    <path d="M10 22.4 L38 22.4" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z" fill="#FF5263"/>
    <path class="sh" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z" fill="#FF5263"/>
    <path class="sh" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z" fill="#FF5263"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="body">
    <path class="gap" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path class="ko" d="M10 22.5 Q10 23.8 11.3 23.8 L36.7 23.8 Q38 23.8 38 22.5 L38 22.3 Q38 21 36.7 21 L11.3 21 Q10 21 10 22.3 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path class="gap" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path class="gap" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
    <path d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="body">
    <path class="s" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path d="M10 22.4 L38 22.4"/>
    </g>
    <g data-part="top">
    <path class="s a2" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path class="s a2" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path class="s a2" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [38, 7.4], 5: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, body: "base", top: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "latch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
