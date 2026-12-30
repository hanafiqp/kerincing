// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-low", label: "Battery low", group: "Basic devices", story: "Nearly empty, it begs for power", color: "#FF8A3D",
  body: "plastic", size: 0.7,
  glass: { front: ["level"], back: ["case"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z" fill="#FF8A3D"/>
    <path class="sh" d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z" fill="#FF8A3D"/>
    <path d="M10 14.8 H33.2 A3 3 0 0 1 36.2 17.8 V30.2 A3 3 0 0 1 33.2 33.2 H10 A3 3 0 0 1 7 30.2 V17.8 A3 3 0 0 1 10 14.8 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="level">
    <path class="sh" d="M11.6 17.4 H13.6 A2 2 0 0 1 15.6 19.4 V28.6 A2 2 0 0 1 13.6 30.6 H11.6 A2 2 0 0 1 9.6 28.6 V19.4 A2 2 0 0 1 11.6 17.4 Z" fill="#c16b3a" transform="translate(0 0.8)"/>
    <path d="M11.6 17.4 H13.6 A2 2 0 0 1 15.6 19.4 V28.6 A2 2 0 0 1 13.6 30.6 H11.6 A2 2 0 0 1 9.6 28.6 V19.4 A2 2 0 0 1 11.6 17.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z"/>
    <path d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z M7 30.2 Q7 33.2 10 33.2 L33.2 33.2 Q36.2 33.2 36.2 30.2 L36.2 17.8 Q36.2 14.8 33.2 14.8 L10 14.8 Q7 14.8 7 17.8 Z"/>
    </g>
    <g data-part="level">
    <path d="M11.6 17.4 H13.6 A2 2 0 0 1 15.6 19.4 V28.6 A2 2 0 0 1 13.6 30.6 H11.6 A2 2 0 0 1 9.6 28.6 V19.4 A2 2 0 0 1 11.6 17.4 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s" d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z"/>
    <path class="s" d="M9.2 10.6 H34 A6.4 6.4 0 0 1 40.4 17 V31 A6.4 6.4 0 0 1 34 37.4 H9.2 A6.4 6.4 0 0 1 2.8 31 V17 A6.4 6.4 0 0 1 9.2 10.6 Z"/>
    <path class="s lt" d="M10 14.8 H33.2 A3 3 0 0 1 36.2 17.8 V30.2 A3 3 0 0 1 33.2 33.2 H10 A3 3 0 0 1 7 30.2 V17.8 A3 3 0 0 1 10 14.8 Z"/>
    </g>
    <g data-part="level">
    <path class="s ac" d="M11.6 17.4 H13.6 A2 2 0 0 1 15.6 19.4 V28.6 A2 2 0 0 1 13.6 30.6 H11.6 A2 2 0 0 1 9.6 28.6 V19.4 A2 2 0 0 1 11.6 17.4 Z"/>
    </g>`,
  pen: { 0: "M42.1 19.9 L42.1 28.1", 1: [15.8, 7.4], 2: [29.6, 6.5], 3: "M12.6 18.7 L12.6 29.3" },
  parts: { case: null, level: null },
  motion: [
    { verb: "press", part: "case", depth: 1.4, sfx: "none" },
    { verb: "pop", part: "level", scale: 1.12, origin: "0% 50%", delay: 90, sfx: "alert" },
  ],
};
