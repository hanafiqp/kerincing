// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hourglass-half", label: "Hourglass half", group: "Lab & physics", story: "Half the time is gone", color: "#FF8A3D", accent: "#8B5CF6",
  body: "glass", size: 0.4,
  glass: { front: ["glass"], back: ["frame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="frame">
    <path class="sh" d="M10.4 3 H37.6 A2.4 2.4 0 0 1 40 5.4 V7 A2.4 2.4 0 0 1 37.6 9.4 H10.4 A2.4 2.4 0 0 1 8 7 V5.4 A2.4 2.4 0 0 1 10.4 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10.4 3 H37.6 A2.4 2.4 0 0 1 40 5.4 V7 A2.4 2.4 0 0 1 37.6 9.4 H10.4 A2.4 2.4 0 0 1 8 7 V5.4 A2.4 2.4 0 0 1 10.4 3 Z" fill="#8B5CF6"/>
    <path class="sh" d="M10.4 38.6 H37.6 A2.4 2.4 0 0 1 40 41 V42.6 A2.4 2.4 0 0 1 37.6 45 H10.4 A2.4 2.4 0 0 1 8 42.6 V41 A2.4 2.4 0 0 1 10.4 38.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10.4 38.6 H37.6 A2.4 2.4 0 0 1 40 41 V42.6 A2.4 2.4 0 0 1 37.6 45 H10.4 A2.4 2.4 0 0 1 8 42.6 V41 A2.4 2.4 0 0 1 10.4 38.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M12 9 H36 C36 18 29 20 27 24 C29 28 36 30 36 39 H12 C12 30 19 28 21 24 C19 20 12 18 12 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 9 H36 C36 18 29 20 27 24 C29 28 36 30 36 39 H12 C12 30 19 28 21 24 C19 20 12 18 12 9 Z" fill="#FF8A3D"/>
    <path d="M16.6 14 H31.4 C30 18 26 19.6 24 22 C22 19.6 18 18 16.6 14 Z" fill="#ffe5d4"/>
    <path d="M16 38 C17 34 21 32.6 24 32.6 C27 32.6 31 34 32 38 Z" fill="#ffe5d4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="frame">
    <path class="gap" d="M10.4 3 H37.6 A2.4 2.4 0 0 1 40 5.4 V7 A2.4 2.4 0 0 1 37.6 9.4 H10.4 A2.4 2.4 0 0 1 8 7 V5.4 A2.4 2.4 0 0 1 10.4 3 Z"/>
    <path d="M10.4 3 H37.6 A2.4 2.4 0 0 1 40 5.4 V7 A2.4 2.4 0 0 1 37.6 9.4 H10.4 A2.4 2.4 0 0 1 8 7 V5.4 A2.4 2.4 0 0 1 10.4 3 Z"/>
    <path class="gap" d="M10.4 38.6 H37.6 A2.4 2.4 0 0 1 40 41 V42.6 A2.4 2.4 0 0 1 37.6 45 H10.4 A2.4 2.4 0 0 1 8 42.6 V41 A2.4 2.4 0 0 1 10.4 38.6 Z"/>
    <path d="M10.4 38.6 H37.6 A2.4 2.4 0 0 1 40 41 V42.6 A2.4 2.4 0 0 1 37.6 45 H10.4 A2.4 2.4 0 0 1 8 42.6 V41 A2.4 2.4 0 0 1 10.4 38.6 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M12 9 H36 C36 18 29 20 27 24 C29 28 36 30 36 39 H12 C12 30 19 28 21 24 C19 20 12 18 12 9 Z"/>
    <path d="M12 9 H36 C36 18 29 20 27 24 C29 28 36 30 36 39 H12 C12 30 19 28 21 24 C19 20 12 18 12 9 Z"/>
    <path class="ko" d="M16.6 14 H31.4 C30 18 26 19.6 24 22 C22 19.6 18 18 16.6 14 Z"/>
    <path class="ko" d="M16 38 C17 34 21 32.6 24 32.6 C27 32.6 31 34 32 38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="frame">
    <path class="s ac" d="M10.4 3 H37.6 A2.4 2.4 0 0 1 40 5.4 V7 A2.4 2.4 0 0 1 37.6 9.4 H10.4 A2.4 2.4 0 0 1 8 7 V5.4 A2.4 2.4 0 0 1 10.4 3 Z"/>
    <path class="s ac" d="M10.4 38.6 H37.6 A2.4 2.4 0 0 1 40 41 V42.6 A2.4 2.4 0 0 1 37.6 45 H10.4 A2.4 2.4 0 0 1 8 42.6 V41 A2.4 2.4 0 0 1 10.4 38.6 Z"/>
    </g>
    <g data-part="glass">
    <path class="s" d="M12 9 H36 C36 18 29 20 27 24 C29 28 36 30 36 39 H12 C12 30 19 28 21 24 C19 20 12 18 12 9 Z"/>
    <path class="s lt" d="M16.6 14 H31.4 C30 18 26 19.6 24 22 C22 19.6 18 18 16.6 14 Z"/>
    <path class="s lt" d="M16 38 C17 34 21 32.6 24 32.6 C27 32.6 31 34 32 38 Z"/>
    </g>
    </g>`,
  pen: { 0: "M9.3 6.2 L38.7 6.2", 1: "M9.3 41.8 L38.7 41.8", 2: [45.2, 7.4], 4: "M17.07 36.26 L20.54 35.78 Q24 35.3 27.46 35.78 L30.93 36.26" },
  parts: { all: null, frame: "all", glass: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "shaker" },
  ],
};
