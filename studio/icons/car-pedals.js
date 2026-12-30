// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-pedals", label: "Car pedals", group: "Car parts", story: "Pressed to the floor", color: "#5B6BB5", accent: "#7C8DB5",
  body: "metal", size: 0.8,
  glass: { front: ["brake", "gas"], back: ["arms"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arms">
    <path class="sh" d="M12.7 5 A2.3 2.3 0 0 1 17.3 5 L17.3 20 A2.3 2.3 0 0 1 12.7 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12.7 5 A2.3 2.3 0 0 1 17.3 5 L17.3 20 A2.3 2.3 0 0 1 12.7 20 Z" fill="#7C8DB5"/>
    <path class="sh" d="M32.7 5 A2.3 2.3 0 0 1 37.3 5 L37.3 16 A2.3 2.3 0 0 1 32.7 16 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M32.7 5 A2.3 2.3 0 0 1 37.3 5 L37.3 16 A2.3 2.3 0 0 1 32.7 16 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="brake">
    <path class="sh" d="M8.4 19 H21.6 A3.4 3.4 0 0 1 25 22.4 V29.6 A3.4 3.4 0 0 1 21.6 33 H8.4 A3.4 3.4 0 0 1 5 29.6 V22.4 A3.4 3.4 0 0 1 8.4 19 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M8.4 19 H21.6 A3.4 3.4 0 0 1 25 22.4 V29.6 A3.4 3.4 0 0 1 21.6 33 H8.4 A3.4 3.4 0 0 1 5 29.6 V22.4 A3.4 3.4 0 0 1 8.4 19 Z" fill="#5B6BB5"/>
    <path d="M10 26 L20 26" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="gas">
    <path class="sh" d="M32.8 15 H38 A3.4 3.4 0 0 1 41.4 18.4 V39.6 A3.4 3.4 0 0 1 38 43 H32.8 A3.4 3.4 0 0 1 29.4 39.6 V18.4 A3.4 3.4 0 0 1 32.8 15 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M32.8 15 H38 A3.4 3.4 0 0 1 41.4 18.4 V39.6 A3.4 3.4 0 0 1 38 43 H32.8 A3.4 3.4 0 0 1 29.4 39.6 V18.4 A3.4 3.4 0 0 1 32.8 15 Z" fill="#5B6BB5"/>
    <path d="M35.4 21 L35.4 37" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arms">
    <path class="gap" d="M12.7 5 A2.3 2.3 0 0 1 17.3 5 L17.3 20 A2.3 2.3 0 0 1 12.7 20 Z"/>
    <path d="M12.7 5 A2.3 2.3 0 0 1 17.3 5 L17.3 20 A2.3 2.3 0 0 1 12.7 20 Z"/>
    <path class="gap" d="M32.7 5 A2.3 2.3 0 0 1 37.3 5 L37.3 16 A2.3 2.3 0 0 1 32.7 16 Z"/>
    <path d="M32.7 5 A2.3 2.3 0 0 1 37.3 5 L37.3 16 A2.3 2.3 0 0 1 32.7 16 Z"/>
    </g>
    <g data-part="brake">
    <path class="gap" d="M8.4 19 H21.6 A3.4 3.4 0 0 1 25 22.4 V29.6 A3.4 3.4 0 0 1 21.6 33 H8.4 A3.4 3.4 0 0 1 5 29.6 V22.4 A3.4 3.4 0 0 1 8.4 19 Z"/>
    <path d="M8.4 19 H21.6 A3.4 3.4 0 0 1 25 22.4 V29.6 A3.4 3.4 0 0 1 21.6 33 H8.4 A3.4 3.4 0 0 1 5 29.6 V22.4 A3.4 3.4 0 0 1 8.4 19 Z"/>
    <path class="ko" d="M10 26.1 Q10 27.4 11.3 27.4 L18.7 27.4 Q20 27.4 20 26.1 L20 25.9 Q20 24.6 18.7 24.6 L11.3 24.6 Q10 24.6 10 25.9 Z"/>
    </g>
    <g data-part="gas">
    <path class="gap" d="M32.8 15 H38 A3.4 3.4 0 0 1 41.4 18.4 V39.6 A3.4 3.4 0 0 1 38 43 H32.8 A3.4 3.4 0 0 1 29.4 39.6 V18.4 A3.4 3.4 0 0 1 32.8 15 Z"/>
    <path d="M32.8 15 H38 A3.4 3.4 0 0 1 41.4 18.4 V39.6 A3.4 3.4 0 0 1 38 43 H32.8 A3.4 3.4 0 0 1 29.4 39.6 V18.4 A3.4 3.4 0 0 1 32.8 15 Z"/>
    <path class="ko" d="M35.3 21 Q34 21 34 22.3 L34 35.7 Q34 37 35.3 37 L35.5 37 Q36.8 37 36.8 35.7 L36.8 22.3 Q36.8 21 35.5 21 Z"/>
    </g>`,
  line: `
    <g data-part="arms">
    <path class="s ac" d="M12.7 5 A2.3 2.3 0 0 1 17.3 5 L17.3 20 A2.3 2.3 0 0 1 12.7 20 Z"/>
    <path class="s ac" d="M32.7 5 A2.3 2.3 0 0 1 37.3 5 L37.3 16 A2.3 2.3 0 0 1 32.7 16 Z"/>
    </g>
    <g data-part="brake">
    <path class="s" d="M8.4 19 H21.6 A3.4 3.4 0 0 1 25 22.4 V29.6 A3.4 3.4 0 0 1 21.6 33 H8.4 A3.4 3.4 0 0 1 5 29.6 V22.4 A3.4 3.4 0 0 1 8.4 19 Z"/>
    <path d="M10 26 L20 26"/>
    </g>
    <g data-part="gas">
    <path class="s" d="M32.8 15 H38 A3.4 3.4 0 0 1 41.4 18.4 V39.6 A3.4 3.4 0 0 1 38 43 H32.8 A3.4 3.4 0 0 1 29.4 39.6 V18.4 A3.4 3.4 0 0 1 32.8 15 Z"/>
    <path d="M35.4 21 L35.4 37"/>
    </g>`,
  pen: { 0: "M15 4.2 L15 20.8", 1: "M35 4.2 L35 16.8", 2: [18.2, 5.6], 4: [12.2, 5.7] },
  parts: { arms: null, brake: null, gas: null },
  motion: [
    { verb: "press", part: "gas", depth: 3, sfx: "engine" },
  ],
};
