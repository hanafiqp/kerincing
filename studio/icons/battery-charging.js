// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-charging", label: "Battery charging", group: "Basic devices", story: "Bolt jumps in", color: "#16B8C4",
  body: "plastic", size: 0.7,
  glass: { front: ["cell1"], back: ["case"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z" fill="#16B8C4"/>
    <path class="sh" d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z" fill="#16B8C4"/>
    <path d="M10 14.8 H33.2 A3 3 0 0 1 36.2 17.8 V30.2 A3 3 0 0 1 33.2 33.2 H10 A3 3 0 0 1 7 30.2 V17.8 A3 3 0 0 1 10 14.8 Z" fill="#cceff2"/>
    </g>
    <g data-part="cell1">
    <path class="sh" d="M23.48 15.79 Q23.6 14.6 22.76 15.46 L14.24 24.14 Q13.4 25 14.6 25.07 L19.8 25.37 Q20.4 25.4 20.33 26 L19.55 32.21 Q19.4 33.4 20.25 32.55 L28.95 23.85 Q29.8 23 28.6 22.93 L23.4 22.63 Q22.8 22.6 22.86 22 Z" fill="#148d9e" transform="translate(0 0.8)"/>
    <path d="M23.48 15.79 Q23.6 14.6 22.76 15.46 L14.24 24.14 Q13.4 25 14.6 25.07 L19.8 25.37 Q20.4 25.4 20.33 26 L19.55 32.21 Q19.4 33.4 20.25 32.55 L28.95 23.85 Q29.8 23 28.6 22.93 L23.4 22.63 Q22.8 22.6 22.86 22 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z"/>
    <path d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z M7 30.2 Q7 33.2 10 33.2 L33.2 33.2 Q36.2 33.2 36.2 30.2 L36.2 17.8 Q36.2 14.8 33.2 14.8 L10 14.8 Q7 14.8 7 17.8 Z"/>
    </g>
    <g data-part="cell1">
    <path d="M23.48 15.79 Q23.6 14.6 22.76 15.46 L14.24 24.14 Q13.4 25 14.6 25.07 L19.8 25.37 Q20.4 25.4 20.33 26 L19.55 32.21 Q19.4 33.4 20.25 32.55 L28.95 23.85 Q29.8 23 28.6 22.93 L23.4 22.63 Q22.8 22.6 22.86 22 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s" d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z"/>
    <path class="s" d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z"/>
    <path class="s lt" d="M10 14.8 H33.2 A3 3 0 0 1 36.2 17.8 V30.2 A3 3 0 0 1 33.2 33.2 H10 A3 3 0 0 1 7 30.2 V17.8 A3 3 0 0 1 10 14.8 Z"/>
    </g>
    <g data-part="cell1">
    <path class="s ac" d="M23.48 15.79 Q23.6 14.6 22.76 15.46 L14.24 24.14 Q13.4 25 14.6 25.07 L19.8 25.37 Q20.4 25.4 20.33 26 L19.55 32.21 Q19.4 33.4 20.25 32.55 L28.95 23.85 Q29.8 23 28.6 22.93 L23.4 22.63 Q22.8 22.6 22.86 22 Z"/>
    </g>`,
  pen: { 1: [19.4, 7.4], 2: 0 },
  parts: { case: null, cell1: null },
  motion: [
    { verb: "press", part: "case", depth: 1.4, sfx: "none" },
    { verb: "pop", part: "cell1", scale: 1.25, origin: "50% 50%", delay: 90, sfx: "charge" },
  ],
};
