// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "electric-meter", label: "Electric meter", group: "Energy", story: "Turn off the lights", color: "#7C8DB5", accent: "#FF5263",
  body: "metal", size: 2,
  glass: { front: ["face"], back: ["box"], top: ["hand", "digits"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z" fill="#fff"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z" fill="#FF5263"/>
    <path class="sh" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z" fill="#FF5263"/>
    </g>
    <g data-part="digits">
    <path d="M14 37 L16 37 M23 37 L25 37 M32 37 L34 37" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    <path d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    <path d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path class="gap" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    <path d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    </g>
    <g data-part="digits">
    <path class="ko" d="M14 38.7 Q14 39.7 15 39.7 L15 39.7 Q16 39.7 16 38.7 L16 35.3 Q16 34.3 15 34.3 L15 34.3 Q14 34.3 14 35.3 Z"/>
    <path class="ko" d="M23 38.7 Q23 39.7 24 39.7 L24 39.7 Q25 39.7 25 38.7 L25 35.3 Q25 34.3 24 34.3 L24 34.3 Q23 34.3 23 35.3 Z"/>
    <path class="ko" d="M32 38.7 Q32 39.7 33 39.7 L33 39.7 Q34 39.7 34 38.7 L34 35.3 Q34 34.3 33 34.3 L33 34.3 Q32 34.3 32 35.3 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    </g>
    <g data-part="face">
    <path class="s ac" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    </g>
    <g data-part="hand">
    <path class="s ac" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path class="s ac" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    </g>
    <g data-part="digits">
    <path d="M14 37 L16 37 M23 37 L25 37 M32 37 L34 37"/>
    </g>`,
  pen: { 0: [35, 7.4], 2: "M23.93 18.07 L29.07 12.53" },
  parts: { box: null, face: null, hand: null, digits: null },
  motion: [
    { verb: "ring", part: "hand", pivot: [24, 18], amp: 16, cycles: 2, tone: "none", sfx: "hum" },
  ],
};
