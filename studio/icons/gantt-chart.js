// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gantt-chart", label: "Gantt chart", group: "Plans & scans", story: "Each task finds its slot", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.8,
  glass: { front: ["bars"], back: ["axis", "mid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axis">
    <path class="sh" d="M4.8 4 Q3 4 3 5.8 L3 43 Q3 45 5 45 L42.2 45 Q44 45 44 43.2 L44 42.8 Q44 41 42.2 41 L9 41 Q7 41 7 39 L7 5.8 Q7 4 5.2 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4.8 4 Q3 4 3 5.8 L3 43 Q3 45 5 45 L42.2 45 Q44 45 44 43.2 L44 42.8 Q44 41 42.2 41 L9 41 Q7 41 7 39 L7 5.8 Q7 4 5.2 4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bars">
    <path class="sh" d="M13 6 H24 A3 3 0 0 1 27 9 V11.4 A3 3 0 0 1 24 14.4 H13 A3 3 0 0 1 10 11.4 V9 A3 3 0 0 1 13 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M13 6 H24 A3 3 0 0 1 27 9 V11.4 A3 3 0 0 1 24 14.4 H13 A3 3 0 0 1 10 11.4 V9 A3 3 0 0 1 13 6 Z" fill="#8B5CF6"/>
    <path class="sh" d="M29 28.6 H41 A3 3 0 0 1 44 31.6 V34 A3 3 0 0 1 41 37 H29 A3 3 0 0 1 26 34 V31.6 A3 3 0 0 1 29 28.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M29 28.6 H41 A3 3 0 0 1 44 31.6 V34 A3 3 0 0 1 41 37 H29 A3 3 0 0 1 26 34 V31.6 A3 3 0 0 1 29 28.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M20 17.3 H34 A3 3 0 0 1 37 20.3 V22.7 A3 3 0 0 1 34 25.7 H20 A3 3 0 0 1 17 22.7 V20.3 A3 3 0 0 1 20 17.3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20 17.3 H34 A3 3 0 0 1 37 20.3 V22.7 A3 3 0 0 1 34 25.7 H20 A3 3 0 0 1 17 22.7 V20.3 A3 3 0 0 1 20 17.3 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axis">
    <path class="gap" d="M4.8 4 Q3 4 3 5.8 L3 43 Q3 45 5 45 L42.2 45 Q44 45 44 43.2 L44 42.8 Q44 41 42.2 41 L9 41 Q7 41 7 39 L7 5.8 Q7 4 5.2 4 Z"/>
    <path d="M4.8 4 Q3 4 3 5.8 L3 43 Q3 45 5 45 L42.2 45 Q44 45 44 43.2 L44 42.8 Q44 41 42.2 41 L9 41 Q7 41 7 39 L7 5.8 Q7 4 5.2 4 Z"/>
    </g>
    <g data-part="bars">
    <path class="gap" d="M13 6 H24 A3 3 0 0 1 27 9 V11.4 A3 3 0 0 1 24 14.4 H13 A3 3 0 0 1 10 11.4 V9 A3 3 0 0 1 13 6 Z"/>
    <path d="M13 6 H24 A3 3 0 0 1 27 9 V11.4 A3 3 0 0 1 24 14.4 H13 A3 3 0 0 1 10 11.4 V9 A3 3 0 0 1 13 6 Z"/>
    <path class="gap" d="M29 28.6 H41 A3 3 0 0 1 44 31.6 V34 A3 3 0 0 1 41 37 H29 A3 3 0 0 1 26 34 V31.6 A3 3 0 0 1 29 28.6 Z"/>
    <path d="M29 28.6 H41 A3 3 0 0 1 44 31.6 V34 A3 3 0 0 1 41 37 H29 A3 3 0 0 1 26 34 V31.6 A3 3 0 0 1 29 28.6 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M20 17.3 H34 A3 3 0 0 1 37 20.3 V22.7 A3 3 0 0 1 34 25.7 H20 A3 3 0 0 1 17 22.7 V20.3 A3 3 0 0 1 20 17.3 Z"/>
    <path d="M20 17.3 H34 A3 3 0 0 1 37 20.3 V22.7 A3 3 0 0 1 34 25.7 H20 A3 3 0 0 1 17 22.7 V20.3 A3 3 0 0 1 20 17.3 Z"/>
    </g>`,
  line: `
    <g data-part="axis">
    <path class="s ac" d="M4.8 4 Q3 4 3 5.8 L3 43 Q3 45 5 45 L42.2 45 Q44 45 44 43.2 L44 42.8 Q44 41 42.2 41 L9 41 Q7 41 7 39 L7 5.8 Q7 4 5.2 4 Z"/>
    </g>
    <g data-part="bars">
    <path class="s" d="M13 6 H24 A3 3 0 0 1 27 9 V11.4 A3 3 0 0 1 24 14.4 H13 A3 3 0 0 1 10 11.4 V9 A3 3 0 0 1 13 6 Z"/>
    <path class="s" d="M29 28.6 H41 A3 3 0 0 1 44 31.6 V34 A3 3 0 0 1 41 37 H29 A3 3 0 0 1 26 34 V31.6 A3 3 0 0 1 29 28.6 Z"/>
    </g>
    <g data-part="mid">
    <path class="s ac" d="M20 17.3 H34 A3 3 0 0 1 37 20.3 V22.7 A3 3 0 0 1 34 25.7 H20 A3 3 0 0 1 17 22.7 V20.3 A3 3 0 0 1 20 17.3 Z"/>
    </g>`,
  pen: { 0: "M5 4 L5 40 Q5 43 8 43 L44 43", 2: [25.4, 6.2], 3: [10.4, 6.2] },
  parts: { axis: null, bars: null, mid: null },
  motion: [
    { verb: "slide", part: "mid", by: [3, 0], hold: 50, sfx: "rows" },
    { verb: "slide", part: "bars", by: [2, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
